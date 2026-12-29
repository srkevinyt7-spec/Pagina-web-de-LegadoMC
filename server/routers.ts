import { z } from "zod";
import {
  archiveAnnouncement,
  addAnnouncementComment,
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncementInteraction,
  getAnnouncementBySlug,
  getPublishedAnnouncementById,
  getNotificationPreference,
  listAdminComments,
  listAdminAnnouncements,
  listPublishedAnnouncements,
  saveNotificationPreference,
  updateAnnouncement,
  createLocalAccount,
  getLocalAccountByIdentifier,
  listLocalAccounts,
  recordLocalSignIn,
  setAnnouncementCommentStatus,
  toggleAnnouncementLike,
  updateLocalAccountRole,
  updateLocalAccountPassword,
  updateLocalAccountProfile,
  updateLocalAccountAccess,
} from "./db";
import { COOKIE_NAME } from "../shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { accountAdminProcedure, adminProcedure, localAccountProcedure, permissionProcedure, publicProcedure, router } from "./_core/trpc";
import { systemRouter } from "./_core/systemRouter";
import { createLocalSession, hashPassword, LOCAL_AUTH_COOKIE, LOCAL_SESSION_TTL_MS, verifyPassword } from "./localAuth";
import { canAssignRole } from "./rolePermissions";
import { storagePut } from "./storage";
import { importDiscordAnnouncements } from "./discordAnnouncements";
import { invokeLLM } from "./_core/llm";
import { getStaffRole, legacyRoleForStaffRole, parsePermissionKeys, permissionDefinitions, permissionKeys, staffRoleDefinitions, staffRoleKeys, type PermissionKey, type StaffRoleKey } from "../shared/staffAccess";
import { getMinecraftStatus } from "./minecraftStatus";

const localRoles = ["miembro", "moderador", "administrador", "fundador"] as const;
const localAccountInput = z.object({
  username: z.string().trim().min(3, "El usuario debe tener al menos 3 caracteres.").max(32).regex(/^[a-zA-Z0-9_]+$/, "Usa letras, números o guion bajo."),
  email: z.string().trim().email("Introduce un correo válido.").max(320),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres.").max(128),
});
const localLoginInput = z.object({ identifier: z.string().trim().min(3).max(320), password: z.string().min(1).max(128) });
const safeAccount = (account: { id: number; username: string; email: string; role: string; staffRole?: string; permissionKeys?: string | null; isActive: boolean; bio?: string; avatarUrl?: string | null; createdAt: Date; lastSignedIn: Date | null }) => ({ id: account.id, username: account.username, email: account.email, role: account.role, staffRole: account.staffRole ?? "miembros", permissionKeys: parsePermissionKeys(account.permissionKeys), isActive: account.isActive, bio: account.bio ?? "", avatarUrl: account.avatarUrl ?? null, createdAt: account.createdAt, lastSignedIn: account.lastSignedIn });
const localCookieOptions = (ctx: { req: any }) => ({ ...getSessionCookieOptions(ctx.req), maxAge: LOCAL_SESSION_TTL_MS });

const announcementInput = z.object({
  slug: z.string().min(3).max(180).regex(/^[a-z0-9-]+$/, "Usa solo minúsculas, números y guiones."),
  title: z.string().min(4).max(180),
  excerpt: z.string().min(8).max(320),
  content: z.string().min(20).max(10000),
  category: z.enum(["actualizacion", "evento", "importante", "comunidad"]),
  status: z.enum(["borrador", "programado", "publicado", "archivado"]),
  isFeatured: z.boolean(),
  imageUrl: z.string().url().optional().nullable(),
  imageSpoiler: z.boolean().default(false),
  scheduledFor: z.date().nullable().optional(),
});
const validateAnnouncementSchedule = (input: z.infer<typeof announcementInput>) => {
  if (input.status === "programado" && (!input.scheduledFor || input.scheduledFor.getTime() <= Date.now() + 60_000)) throw new Error("Elige una fecha y hora de al menos un minuto en el futuro.");
};

const preferenceInput = z.object({
  visitorId: z.string().min(12).max(80),
  wantsNotifications: z.boolean(),
  important: z.boolean(),
  updates: z.boolean(),
  events: z.boolean(),
  community: z.boolean(),
  browserPermission: z.string().max(24),
  pushEndpoint: z.string().url().optional().nullable(),
  pushP256dh: z.string().optional().nullable(),
  pushAuth: z.string().optional().nullable(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.localAccount ? { ...safeAccount(opts.ctx.localAccount), authProvider: "local" as const } : opts.ctx.user ? { id: opts.ctx.user.id, username: opts.ctx.user.name ?? "Administrador", email: opts.ctx.user.email, role: "fundador" as const, staffRole: "fundador", permissionKeys, isActive: true, bio: "", avatarUrl: null, createdAt: opts.ctx.user.createdAt, lastSignedIn: opts.ctx.user.lastSignedIn, authProvider: "web" as const } : null),
    register: publicProcedure.input(localAccountInput).mutation(async ({ input, ctx }) => {
      const existing = await getLocalAccountByIdentifier(input.email) ?? await getLocalAccountByIdentifier(input.username);
      if (existing) throw new Error("Ese correo o nombre de usuario ya está en uso.");
      const account = await createLocalAccount({ username: input.username, email: input.email, passwordHash: await hashPassword(input.password) });
      const token = await createLocalSession(account.id);
      ctx.res.cookie(LOCAL_AUTH_COOKIE, token, localCookieOptions(ctx));
      return safeAccount(account);
    }),
    login: publicProcedure.input(localLoginInput).mutation(async ({ input, ctx }) => {
      const account = await getLocalAccountByIdentifier(input.identifier);
      if (!account || !account.isActive || !(await verifyPassword(input.password, account.passwordHash))) throw new Error("Correo, usuario o contraseña incorrectos.");
      await recordLocalSignIn(account.id);
      const token = await createLocalSession(account.id);
      ctx.res.cookie(LOCAL_AUTH_COOKIE, token, localCookieOptions(ctx));
      return safeAccount({ ...account, lastSignedIn: new Date() });
    }),
    profile: router({
      update: localAccountProcedure.input(z.object({ username: z.string().trim().min(3).max(32).regex(/^[a-zA-Z0-9_]+$/, "Usa letras, números o guion bajo."), bio: z.string().trim().max(180) })).mutation(async ({ ctx, input }) => {
        const duplicate = await getLocalAccountByIdentifier(input.username);
        if (duplicate && duplicate.id !== ctx.localAccount.id) throw new Error("Ese nombre de usuario ya está en uso.");
        return safeAccount(await updateLocalAccountProfile(ctx.localAccount.id, input));
      }),
      changePassword: localAccountProcedure.input(z.object({ currentPassword: z.string().min(1).max(128), newPassword: z.string().min(8, "La nueva contraseña debe tener al menos 8 caracteres.").max(128) })).mutation(async ({ ctx, input }) => {
        if (!(await verifyPassword(input.currentPassword, ctx.localAccount.passwordHash))) throw new Error("La contraseña actual no es correcta.");
        await updateLocalAccountPassword(ctx.localAccount.id, await hashPassword(input.newPassword));
        return { success: true } as const;
      }),
      uploadAvatar: localAccountProcedure.input(z.object({ dataUrl: z.string().min(32).max(3_000_000) })).mutation(async ({ ctx, input }) => {
        const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(input.dataUrl);
        if (!match) throw new Error("Usa una imagen PNG, JPG o WEBP válida.");
        const bytes = Buffer.from(match[2], "base64");
        if (!bytes.length || bytes.length > 2 * 1024 * 1024) throw new Error("La foto debe pesar menos de 2 MB.");
        const extension = match[1] === "image/png" ? "png" : match[1] === "image/webp" ? "webp" : "jpg";
        const { url } = await storagePut(`avatars/${ctx.localAccount.id}/perfil.${extension}`, bytes, match[1]);
        return safeAccount(await updateLocalAccountProfile(ctx.localAccount.id, { username: ctx.localAccount.username, bio: ctx.localAccount.bio, avatarUrl: url }));
      }),
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      ctx.res.clearCookie(LOCAL_AUTH_COOKIE, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  announcements: router({
    list: publicProcedure.input(z.object({ limit: z.number().min(1).max(30).default(12) }).optional()).query(({ input }) => listPublishedAnnouncements(input?.limit ?? 12)),
    bySlug: publicProcedure.input(z.object({ slug: z.string().min(3) })).query(({ input }) => getAnnouncementBySlug(input.slug)),
    interaction: router({
      get: publicProcedure.input(z.object({ announcementId: z.number().int().positive() })).query(async ({ ctx, input }) => {
        if (!await getPublishedAnnouncementById(input.announcementId)) throw new Error("La publicación no está disponible.");
        return getAnnouncementInteraction(input.announcementId, ctx.localAccount?.id);
      }),
      toggleLike: localAccountProcedure.input(z.object({ announcementId: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
        if (!await getPublishedAnnouncementById(input.announcementId)) throw new Error("La publicación no está disponible.");
        return toggleAnnouncementLike(input.announcementId, ctx.localAccount.id);
      }),
      comment: localAccountProcedure.input(z.object({ announcementId: z.number().int().positive(), body: z.string().trim().min(1, "Escribe un comentario.").max(600) })).mutation(async ({ ctx, input }) => {
        if (!await getPublishedAnnouncementById(input.announcementId)) throw new Error("La publicación no está disponible.");
        await addAnnouncementComment(input.announcementId, ctx.localAccount.id, input.body);
        return { success: true } as const;
      }),
    }),
  }),
  minecraft: router({
    status: publicProcedure.query(() => getMinecraftStatus()),
  }),
  notificationPreferences: router({
    get: publicProcedure.input(z.object({ visitorId: z.string().min(12).max(80) })).query(async ({ input }) => (await getNotificationPreference(input.visitorId)) ?? null),
    save: publicProcedure.input(preferenceInput).mutation(({ input }) => saveNotificationPreference(input)),
  }),
  admin: router({
    announcements: router({
      list: adminProcedure.query(() => listAdminAnnouncements()),
      create: adminProcedure.input(announcementInput).mutation(({ input }) => { validateAnnouncementSchedule(input); return createAnnouncement(input); }),
      update: adminProcedure.input(z.object({ id: z.number().int().positive(), data: announcementInput })).mutation(({ input }) => { validateAnnouncementSchedule(input.data); return updateAnnouncement(input.id, input.data); }),
      uploadImage: adminProcedure.input(z.object({ dataUrl: z.string().min(32).max(7_000_000) })).mutation(async ({ input }) => {
        const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(input.dataUrl);
        if (!match) throw new Error("Usa una imagen PNG, JPG o WEBP válida.");
        const bytes = Buffer.from(match[2], "base64");
        if (!bytes.length || bytes.length > 5 * 1024 * 1024) throw new Error("La foto debe pesar menos de 5 MB.");
        const extension = match[1] === "image/png" ? "png" : match[1] === "image/webp" ? "webp" : "jpg";
        return storagePut(`announcements/manual/${Date.now()}.${extension}`, bytes, match[1]);
      }),
      importDiscord: adminProcedure.mutation(() => importDiscordAnnouncements()),
      archive: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(({ input }) => archiveAnnouncement(input.id)),
      delete: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => { await deleteAnnouncement(input.id); return { success: true } as const; }),
    }),
    users: router({
      list: accountAdminProcedure.query(() => listLocalAccounts().then((accounts) => accounts.map(safeAccount))),
      updateRole: accountAdminProcedure.input(z.object({ id: z.number().int().positive(), role: z.enum(localRoles) })).mutation(async ({ ctx, input }) => {
        const actorRole = ctx.user?.role === "admin" ? "fundador" : ctx.localAccount?.role;
        if (!canAssignRole(actorRole, input.role, ctx.user?.role === "admin")) throw new Error("Solo un Fundador puede asignar ese rango.");
        const target = await updateLocalAccountRole(input.id, input.role);
        return safeAccount(target);
      }),
    }),
    access: router({
      catalog: permissionProcedure("permissions.manage").query(() => ({ roles: staffRoleDefinitions, permissions: permissionDefinitions })),
      assignByEmail: permissionProcedure("members.assign_roles").input(z.object({ email: z.string().email(), staffRole: z.enum(staffRoleKeys), permissionKeys: z.array(z.enum(permissionKeys)).max(permissionKeys.length) })).mutation(async ({ ctx, input }) => {
        const account = await getLocalAccountByIdentifier(input.email);
        if (!account) throw new Error("No existe una cuenta con ese correo.");
        const actorIsFounder = ctx.user?.role === "admin" || ctx.localAccount?.staffRole === "fundador" || parsePermissionKeys(ctx.localAccount?.permissionKeys).includes("founder.all");
        if (["fundador", "fundadora", "co_fundador"].includes(input.staffRole) && !actorIsFounder) throw new Error("Solo un Fundador puede asignar ese rango.");
        const allowedPermissions = input.permissionKeys.filter(key => permissionKeys.includes(key));
        const updated = await updateLocalAccountAccess(account.id, { staffRole: input.staffRole, legacyRole: legacyRoleForStaffRole(input.staffRole), permissionKeys: allowedPermissions });
        return safeAccount(updated);
      }),
      suggestPermissions: permissionProcedure("ai.permissions.suggest").input(z.object({ staffRole: z.enum(staffRoleKeys), context: z.string().trim().max(500).optional() })).mutation(async ({ input }) => {
        const selectedRole = getStaffRole(input.staffRole);
        const response = await invokeLLM({ model: "gpt-5-mini", maxTokens: 700, messages: [
          { role: "system", content: "Eres un asesor de permisos para un servidor de Minecraft y Discord. Solo puedes proponer claves que existan en el catálogo. Aplica mínimo privilegio: nunca propongas founder.all, permissions.manage, members.assign_roles ni developer.tools salvo que el rango sea de dirección o desarrollo técnico. Responde JSON estricto." },
          { role: "user", content: JSON.stringify({ role: selectedRole, extraContext: input.context ?? "", availablePermissions: permissionDefinitions }) },
        ], outputSchema: { name: "permission_suggestion", strict: true, schema: { type: "object", properties: { permissionKeys: { type: "array", items: { type: "string", enum: permissionKeys }, maxItems: permissionKeys.length }, reason: { type: "string", maxLength: 500 } }, required: ["permissionKeys", "reason"], additionalProperties: false } } });
        const raw = response.choices[0]?.message.content;
        const parsed = typeof raw === "string" ? JSON.parse(raw) as { permissionKeys: PermissionKey[]; reason: string } : null;
        if (!parsed) throw new Error("La IA no devolvió una propuesta válida.");
        const allowedForRole = new Set(getStaffRole(input.staffRole).permissions);
        const safeProposal = parsed.permissionKeys.filter(key => permissionKeys.includes(key) && allowedForRole.has(key));
        return { permissionKeys: safeProposal, reason: parsed.reason };
      }),
    }),
    comments: router({
      list: permissionProcedure("support.respond").query(() => listAdminComments()),
      setStatus: permissionProcedure("support.respond").input(z.object({ id: z.number().int().positive(), status: z.enum(["visible", "oculto", "eliminado"]) })).mutation(async ({ input }) => {
        await setAnnouncementCommentStatus(input.id, input.status);
        return { success: true } as const;
      }),
    }),
  }),
});

export type AppRouter = typeof appRouter;
