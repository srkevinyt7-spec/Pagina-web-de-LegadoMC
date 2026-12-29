import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";
import { hashPassword } from "./localAuth";

const mocks = vi.hoisted(() => ({
  archiveAnnouncement: vi.fn(),
  createAnnouncement: vi.fn(),
  deleteAnnouncement: vi.fn(),
  getAnnouncementBySlug: vi.fn(),
  getPublishedAnnouncementById: vi.fn(),
  getAnnouncementInteraction: vi.fn(),
  getNotificationPreference: vi.fn(),
  listAdminAnnouncements: vi.fn(),
  listPublishedAnnouncements: vi.fn(),
  saveNotificationPreference: vi.fn(),
  updateAnnouncement: vi.fn(),
  createLocalAccount: vi.fn(),
  getLocalAccountByIdentifier: vi.fn(),
  listLocalAccounts: vi.fn(),
  recordLocalSignIn: vi.fn(),
  updateLocalAccountRole: vi.fn(),
  updateLocalAccountPassword: vi.fn(),
  updateLocalAccountProfile: vi.fn(),
  storagePut: vi.fn(),
  updateLocalAccountAccess: vi.fn(),
  toggleAnnouncementLike: vi.fn(),
  addAnnouncementComment: vi.fn(),
  listAdminComments: vi.fn(),
  setAnnouncementCommentStatus: vi.fn(),
  importDiscordAnnouncements: vi.fn(),
  invokeLLM: vi.fn(),
}));

vi.mock("./db", () => mocks);
vi.mock("./storage", () => ({ storagePut: mocks.storagePut }));
vi.mock("./_core/llm", () => ({ invokeLLM: mocks.invokeLLM }));
vi.mock("./discordAnnouncements", () => ({ importDiscordAnnouncements: mocks.importDiscordAnnouncements }));

const { appRouter } = await import("./routers");

const baseAccount = {
  id: 7,
  username: "Aventurero",
  email: "aventurero@legadomc.test",
  passwordHash: "",
  role: "miembro" as const,
  isActive: true,
  bio: "",
  avatarUrl: null,
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
  lastSignedIn: null,
};

function context(localAccount: TrpcContext["localAccount"] = null) {
  const cookies: Array<{ name: string; value: string }> = [];
  return {
    cookies,
    ctx: {
      user: null,
      localAccount,
      req: { protocol: "https", headers: {} },
      res: { cookie: (name: string, value: string) => cookies.push({ name, value }), clearCookie: vi.fn() },
    } as unknown as TrpcContext,
  };
}

describe("local account routes", () => {
  beforeEach(() => vi.clearAllMocks());

  it("creates a member account and writes a local session cookie", async () => {
    mocks.getLocalAccountByIdentifier.mockResolvedValue(undefined);
    mocks.createLocalAccount.mockResolvedValue(baseAccount);
    const { ctx, cookies } = context();
    const result = await appRouter.createCaller(ctx).auth.register({ username: "Aventurero", email: baseAccount.email, password: "ClaveSegura123" });

    expect(result.role).toBe("miembro");
    expect(mocks.createLocalAccount).toHaveBeenCalledWith(expect.objectContaining({ username: "Aventurero", email: baseAccount.email }));
    expect(cookies[0]?.name).toBe("legadomc-local-session");
  });

  it("rejects duplicate identities and invalid credentials", async () => {
    mocks.getLocalAccountByIdentifier.mockResolvedValue(baseAccount);
    const first = context();
    await expect(appRouter.createCaller(first.ctx).auth.register({ username: "Aventurero", email: baseAccount.email, password: "ClaveSegura123" })).rejects.toThrow("ya está en uso");

    mocks.getLocalAccountByIdentifier.mockResolvedValue(undefined);
    const second = context();
    await expect(appRouter.createCaller(second.ctx).auth.login({ identifier: "nadie", password: "incorrecta" })).rejects.toThrow("incorrectos");
  });

  it("returns null instead of undefined for visitors without saved notification preferences", async () => {
    mocks.getNotificationPreference.mockResolvedValue(undefined);
    await expect(appRouter.createCaller(context().ctx).notificationPreferences.get({ visitorId: "a0c1f954-5912-452f-b376-bc9659e4d33b" })).resolves.toBeNull();
  });

  it("starts a session only when the saved password matches", async () => {
    mocks.getLocalAccountByIdentifier.mockResolvedValue({ ...baseAccount, passwordHash: await hashPassword("ClaveSegura123") });
    const { ctx, cookies } = context();
    const result = await appRouter.createCaller(ctx).auth.login({ identifier: baseAccount.email, password: "ClaveSegura123" });
    expect(result.username).toBe("Aventurero");
    expect(mocks.recordLocalSignIn).toHaveBeenCalledWith(7);
    expect(cookies).toHaveLength(1);
  });

  it("enforces the role hierarchy when changing account ranks", async () => {
    const administrator = { ...baseAccount, id: 2, role: "administrador" as const };
    const adminContext = context(administrator);
    await expect(appRouter.createCaller(adminContext.ctx).admin.users.updateRole({ id: 7, role: "fundador" })).rejects.toThrow("Solo un Fundador");

    mocks.updateLocalAccountRole.mockResolvedValue({ ...baseAccount, role: "fundador" });
    const founder = { ...baseAccount, id: 1, role: "fundador" as const };
    const founderContext = context(founder);
    const result = await appRouter.createCaller(founderContext.ctx).admin.users.updateRole({ id: 7, role: "fundador" });
    expect(result.role).toBe("fundador");
  });

  it("updates profile data only for the active local account", async () => {
    mocks.getLocalAccountByIdentifier.mockResolvedValue(undefined);
    mocks.updateLocalAccountProfile.mockResolvedValue({ ...baseAccount, username: "Constructor", bio: "Me gusta construir." });
    const ownAccount = { ...baseAccount, passwordHash: await hashPassword("ClaveSegura123") };
    const ownContext = context(ownAccount);
    const result = await appRouter.createCaller(ownContext.ctx).auth.profile.update({ username: "Constructor", bio: "Me gusta construir." });
    expect(result.username).toBe("Constructor");
    expect(mocks.updateLocalAccountProfile).toHaveBeenCalledWith(7, { username: "Constructor", bio: "Me gusta construir." });
  });

  it("requires the current password before changing it", async () => {
    const ownAccount = { ...baseAccount, passwordHash: await hashPassword("ClaveSegura123") };
    const ownContext = context(ownAccount);
    await expect(appRouter.createCaller(ownContext.ctx).auth.profile.changePassword({ currentPassword: "incorrecta", newPassword: "OtraClaveSegura123" })).rejects.toThrow("actual no es correcta");

    await appRouter.createCaller(ownContext.ctx).auth.profile.changePassword({ currentPassword: "ClaveSegura123", newPassword: "OtraClaveSegura123" });
    expect(mocks.updateLocalAccountPassword).toHaveBeenCalledWith(7, expect.any(String));
  });

  it("accepts only safe image data for an avatar", async () => {
    const ownAccount = { ...baseAccount, passwordHash: await hashPassword("ClaveSegura123") };
    const ownContext = context(ownAccount);
    await expect(appRouter.createCaller(ownContext.ctx).auth.profile.uploadAvatar({ dataUrl: `data:text/plain;base64,${"a".repeat(40)}` })).rejects.toThrow("PNG, JPG o WEBP");

    mocks.storagePut.mockResolvedValue({ key: "avatars/7/perfil.png", url: "/storage/avatars/7/perfil.png" });
    mocks.updateLocalAccountProfile.mockResolvedValue({ ...baseAccount, avatarUrl: "/storage/avatars/7/perfil.png" });
    const result = await appRouter.createCaller(ownContext.ctx).auth.profile.uploadAvatar({ dataUrl: "data:image/png;base64,aGVsbG8gaGVsbG8gaGVsbG8=" });
    expect(result.avatarUrl).toBe("/storage/avatars/7/perfil.png");
    expect(mocks.storagePut).toHaveBeenCalledWith("avatars/7/perfil.png", expect.any(Buffer), "image/png");
  });

  it("lists role catalog only for accounts with permission control", async () => {
    const memberContext = context({ ...baseAccount, staffRole: "miembros", permissionKeys: "[]" } as TrpcContext["localAccount"]);
    await expect(appRouter.createCaller(memberContext.ctx).admin.access.catalog()).rejects.toThrow("no tiene ese permiso");

    const founderContext = context({ ...baseAccount, staffRole: "fundador", permissionKeys: '["founder.all"]' } as TrpcContext["localAccount"]);
    const catalog = await appRouter.createCaller(founderContext.ctx).admin.access.catalog();
    expect(catalog.roles.some(role => role.key === "helper")).toBe(true);
    expect(catalog.roles.some(role => role.key === "ancestro")).toBe(false);
  });

  it("assigns a normal role by email only with founder permission", async () => {
    const founder = { ...baseAccount, staffRole: "fundador", permissionKeys: '["founder.all"]' } as TrpcContext["localAccount"];
    mocks.getLocalAccountByIdentifier.mockResolvedValue(baseAccount);
    mocks.updateLocalAccountAccess.mockResolvedValue({ ...baseAccount, role: "moderador", staffRole: "helper", permissionKeys: '["panel.view","support.respond"]' });
    const result = await appRouter.createCaller(context(founder).ctx).admin.access.assignByEmail({ email: baseAccount.email, staffRole: "helper", permissionKeys: ["panel.view", "support.respond"] });
    expect(result.staffRole).toBe("helper");
    expect(mocks.updateLocalAccountAccess).toHaveBeenCalledWith(7, expect.objectContaining({ staffRole: "helper", permissionKeys: ["panel.view", "support.respond"] }));
  });

  it("blocks non-founders from assigning founder ranks and reports unknown emails", async () => {
    const manager = { ...baseAccount, staffRole: "manager", permissionKeys: '["members.assign_roles"]' } as TrpcContext["localAccount"];
    mocks.getLocalAccountByIdentifier.mockResolvedValue(baseAccount);
    await expect(appRouter.createCaller(context(manager).ctx).admin.access.assignByEmail({ email: baseAccount.email, staffRole: "fundador", permissionKeys: ["founder.all"] })).rejects.toThrow("Solo un Fundador");

    const founder = { ...baseAccount, staffRole: "fundador", permissionKeys: '["founder.all"]' } as TrpcContext["localAccount"];
    mocks.getLocalAccountByIdentifier.mockResolvedValue(undefined);
    await expect(appRouter.createCaller(context(founder).ctx).admin.access.assignByEmail({ email: "nadie@legadomc.test", staffRole: "helper", permissionKeys: ["panel.view"] })).rejects.toThrow("No existe una cuenta");
  });

  it("uses AI only to return a reviewable permission proposal", async () => {
    const founder = { ...baseAccount, staffRole: "fundador", permissionKeys: '["founder.all"]' } as TrpcContext["localAccount"];
    mocks.invokeLLM.mockResolvedValue({ choices: [{ message: { content: JSON.stringify({ permissionKeys: ["panel.view", "support.respond", "founder.all", "permissions.manage", "members.assign_roles", "developer.tools"], reason: "Helper solo necesita acceso al panel y soporte." }) } }] });
    const result = await appRouter.createCaller(context(founder).ctx).admin.access.suggestPermissions({ staffRole: "helper", context: "Atiende dudas de jugadores." });
    expect(result.permissionKeys).toEqual(["panel.view", "support.respond"]);
    expect(mocks.updateLocalAccountAccess).not.toHaveBeenCalled();
  });

  it("allows an authenticated local account to react and comment on a published announcement", async () => {
    mocks.getPublishedAnnouncementById.mockResolvedValue({ id: 55, status: "publicado" });
    mocks.toggleAnnouncementLike.mockResolvedValue({ liked: true, likeCount: 1 });
    const account = { ...baseAccount, staffRole: "miembros", permissionKeys: "[]" } as TrpcContext["localAccount"];
    const caller = appRouter.createCaller(context(account).ctx);
    await expect(caller.announcements.interaction.toggleLike({ announcementId: 55 })).resolves.toEqual({ liked: true, likeCount: 1 });
    await expect(caller.announcements.interaction.comment({ announcementId: 55, body: "Qué buena actualización." })).resolves.toEqual({ success: true });
    expect(mocks.addAnnouncementComment).toHaveBeenCalledWith(55, 7, "Qué buena actualización.");
  });

  it("requires support permission to list and moderate comments", async () => {
    const member = { ...baseAccount, staffRole: "miembros", permissionKeys: "[]" } as TrpcContext["localAccount"];
    await expect(appRouter.createCaller(context(member).ctx).admin.comments.list()).rejects.toThrow("no tiene ese permiso");

    const staff = { ...baseAccount, staffRole: "helper", permissionKeys: '["support.respond"]' } as TrpcContext["localAccount"];
    mocks.listAdminComments.mockResolvedValue([{ id: 4, status: "visible" }]);
    await expect(appRouter.createCaller(context(staff).ctx).admin.comments.list()).resolves.toEqual([{ id: 4, status: "visible" }]);
    await expect(appRouter.createCaller(context(staff).ctx).admin.comments.setStatus({ id: 4, status: "oculto" })).resolves.toEqual({ success: true });
    expect(mocks.setAnnouncementCommentStatus).toHaveBeenCalledWith(4, "oculto");
    await expect(appRouter.createCaller(context(staff).ctx).admin.comments.setStatus({ id: 4, status: "eliminado" })).resolves.toEqual({ success: true });
    await expect(appRouter.createCaller(context(staff).ctx).admin.comments.setStatus({ id: 4, status: "visible" })).resolves.toEqual({ success: true });
    expect(mocks.setAnnouncementCommentStatus).toHaveBeenNthCalledWith(3, 4, "visible");
  });

  it("rejects social actions without a local session and invalid comment bodies", async () => {
    const anonymous = appRouter.createCaller(context().ctx);
    await expect(anonymous.announcements.interaction.toggleLike({ announcementId: 55 })).rejects.toThrow("Inicia sesión con tu cuenta de LegadoMC.");
    await expect(anonymous.announcements.interaction.comment({ announcementId: 55, body: "Hola" })).rejects.toThrow("Inicia sesión con tu cuenta de LegadoMC.");

    const account = { ...baseAccount, staffRole: "miembros", permissionKeys: "[]" } as TrpcContext["localAccount"];
    const caller = appRouter.createCaller(context(account).ctx);
    await expect(caller.announcements.interaction.comment({ announcementId: 55, body: "   " })).rejects.toThrow("Escribe un comentario.");
    await expect(caller.announcements.interaction.comment({ announcementId: 55, body: "a".repeat(601) })).rejects.toThrow();
  });

  it("creates, edits, schedules, imports and deletes announcements only through staff access", async () => {
    const member = { ...baseAccount, staffRole: "miembros", permissionKeys: "[]" } as TrpcContext["localAccount"];
    await expect(appRouter.createCaller(context(member).ctx).admin.announcements.delete({ id: 3 })).rejects.toThrow("required permission");

    const moderator = { ...baseAccount, role: "moderador", staffRole: "mod", permissionKeys: "[]" } as TrpcContext["localAccount"];
    const caller = appRouter.createCaller(context(moderator).ctx);
    const scheduled = { slug: "evento-programado", title: "Evento programado", excerpt: "Un evento que llegará después.", content: "Este anuncio se publicará de manera automática cuando llegue la fecha elegida.", category: "evento" as const, status: "programado" as const, isFeatured: false, imageUrl: null, scheduledFor: new Date(Date.now() + 5 * 60_000) };
    await caller.admin.announcements.create(scheduled);
    expect(mocks.createAnnouncement).toHaveBeenCalledWith({ ...scheduled, imageSpoiler: false });
    const edited = { ...scheduled, title: "Evento programado actualizado", imageSpoiler: true };
    await caller.admin.announcements.update({ id: 3, data: edited });
    expect(mocks.updateAnnouncement).toHaveBeenCalledWith(3, edited);
    await expect(caller.admin.announcements.create({ ...scheduled, scheduledFor: new Date(Date.now() - 1_000) })).rejects.toThrow("al menos un minuto");
    mocks.importDiscordAnnouncements.mockResolvedValue({ found: 2, imported: 0, updated: 2, skipped: 0 });
    await expect(caller.admin.announcements.importDiscord()).resolves.toEqual({ found: 2, imported: 0, updated: 2, skipped: 0 });
    expect(mocks.importDiscordAnnouncements).toHaveBeenCalledOnce();
    await expect(caller.admin.announcements.delete({ id: 3 })).resolves.toEqual({ success: true });
    expect(mocks.deleteAnnouncement).toHaveBeenCalledWith(3);
  });

  it("uploads a safe image for an announcement only through staff access", async () => {
    const member = { ...baseAccount, staffRole: "miembros", permissionKeys: "[]" } as TrpcContext["localAccount"];
    await expect(appRouter.createCaller(context(member).ctx).admin.announcements.uploadImage({ dataUrl: "data:image/png;base64,aGVsbG8gaGVsbG8gaGVsbG8=" })).rejects.toThrow("required permission");

    const moderator = { ...baseAccount, role: "moderador", staffRole: "mod", permissionKeys: "[]" } as TrpcContext["localAccount"];
    mocks.storagePut.mockResolvedValue({ key: "announcements/manual/foto.png", url: "/storage/announcements/manual/foto.png" });
    await expect(appRouter.createCaller(context(moderator).ctx).admin.announcements.uploadImage({ dataUrl: "data:image/png;base64,aGVsbG8gaGVsbG8gaGVsbG8=" })).resolves.toMatchObject({ url: "/storage/announcements/manual/foto.png" });
    expect(mocks.storagePut).toHaveBeenCalledWith(expect.stringMatching(/^announcements\/manual\//), expect.any(Buffer), "image/png");
  });
});
