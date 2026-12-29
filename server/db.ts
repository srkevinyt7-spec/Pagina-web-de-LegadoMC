import { and, desc, eq, lte, or, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  announcements,
  announcementComments,
  announcementLikes,
  type Announcement,
  type InsertUser,
  localAccounts,
  type LocalAccount,
  type LocalRole,
  notificationPreferences,
  siteSchedules,
  type User,
  users,
} from "../drizzle/schema";
import { ENV } from "./_core/env";
import type { PermissionKey, StaffRoleKey } from "../shared/staffAccess";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;

  const values: InsertUser = { openId: user.openId, lastSignedIn: new Date() };
  const updateSet: Record<string, unknown> = { lastSignedIn: new Date() };
  for (const field of ["name", "email", "loginMethod"] as const) {
    if (user[field] !== undefined) {
      values[field] = user[field] ?? null;
      updateSet[field] = user[field] ?? null;
    }
  }
  values.role = user.role ?? (user.openId === ENV.ownerOpenId ? "admin" : "user");
  updateSet.role = values.role;
  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string): Promise<User | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result[0];
}

export type CreateLocalAccountInput = { username: string; email: string; passwordHash: string };

export async function createLocalAccount(input: CreateLocalAccountInput): Promise<LocalAccount> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.insert(localAccounts).values({ username: input.username, email: input.email.toLowerCase(), passwordHash: input.passwordHash, role: "miembro", staffRole: "miembros", permissionKeys: "[]" });
  const result = await db.select().from(localAccounts).where(eq(localAccounts.email, input.email.toLowerCase())).limit(1);
  if (!result[0]) throw new Error("No fue posible crear la cuenta.");
  return result[0];
}

export async function getLocalAccountById(id: number): Promise<LocalAccount | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(localAccounts).where(eq(localAccounts.id, id)).limit(1);
  return result[0];
}

export async function getLocalAccountByIdentifier(identifier: string): Promise<LocalAccount | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const value = identifier.trim();
  const result = await db.select().from(localAccounts).where(or(eq(localAccounts.email, value.toLowerCase()), eq(localAccounts.username, value))).limit(1);
  return result[0];
}

export async function listLocalAccounts(): Promise<LocalAccount[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(localAccounts).orderBy(desc(localAccounts.createdAt));
}

export async function updateLocalAccountRole(id: number, role: LocalRole): Promise<LocalAccount> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.update(localAccounts).set({ role }).where(eq(localAccounts.id, id));
  const updated = await getLocalAccountById(id);
  if (!updated) throw new Error("No se encontró la cuenta.");
  return updated;
}

export async function recordLocalSignIn(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(localAccounts).set({ lastSignedIn: new Date() }).where(eq(localAccounts.id, id));
}

export async function updateLocalAccountProfile(id: number, input: { username: string; bio: string; avatarUrl?: string | null }): Promise<LocalAccount> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  const update: { username: string; bio: string; avatarUrl?: string | null } = { username: input.username, bio: input.bio };
  if (input.avatarUrl !== undefined) update.avatarUrl = input.avatarUrl;
  await db.update(localAccounts).set(update).where(eq(localAccounts.id, id));
  const updated = await getLocalAccountById(id);
  if (!updated) throw new Error("No se encontró la cuenta.");
  return updated;
}

export async function updateLocalAccountPassword(id: number, passwordHash: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.update(localAccounts).set({ passwordHash }).where(eq(localAccounts.id, id));
}

export async function updateLocalAccountAccess(id: number, input: { staffRole: StaffRoleKey; legacyRole: LocalRole; permissionKeys: PermissionKey[] }): Promise<LocalAccount> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.update(localAccounts).set({ role: input.legacyRole, staffRole: input.staffRole, permissionKeys: JSON.stringify(input.permissionKeys) }).where(eq(localAccounts.id, id));
  const updated = await getLocalAccountById(id);
  if (!updated) throw new Error("No se encontró la cuenta.");
  return updated;
}

export type PublicAnnouncementComment = {
  id: number;
  announcementId: number;
  body: string;
  status: "visible" | "oculto" | "eliminado";
  createdAt: Date;
  username: string;
  avatarUrl: string | null;
  staffRole: string;
};

export async function getAnnouncementInteraction(announcementId: number, accountId?: number) {
  const db = await getDb();
  if (!db) return { likeCount: 0, likedByViewer: false, comments: [] as PublicAnnouncementComment[] };
  const [likeRow] = await db.select({ count: sql<number>`count(*)` }).from(announcementLikes).where(eq(announcementLikes.announcementId, announcementId));
  const comments = await db.select({ id: announcementComments.id, announcementId: announcementComments.announcementId, body: announcementComments.body, status: announcementComments.status, createdAt: announcementComments.createdAt, username: localAccounts.username, avatarUrl: localAccounts.avatarUrl, staffRole: localAccounts.staffRole }).from(announcementComments).innerJoin(localAccounts, eq(announcementComments.accountId, localAccounts.id)).where(and(eq(announcementComments.announcementId, announcementId), eq(announcementComments.status, "visible"))).orderBy(desc(announcementComments.createdAt));
  let likedByViewer = false;
  if (accountId) {
    const viewerLike = await db.select({ id: announcementLikes.id }).from(announcementLikes).where(and(eq(announcementLikes.announcementId, announcementId), eq(announcementLikes.accountId, accountId))).limit(1);
    likedByViewer = Boolean(viewerLike[0]);
  }
  return { likeCount: Number(likeRow?.count ?? 0), likedByViewer, comments };
}

export async function toggleAnnouncementLike(announcementId: number, accountId: number) {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  const existing = await db.select({ id: announcementLikes.id }).from(announcementLikes).where(and(eq(announcementLikes.announcementId, announcementId), eq(announcementLikes.accountId, accountId))).limit(1);
  const liked = !existing[0];
  if (liked) await db.insert(announcementLikes).values({ announcementId, accountId });
  else await db.delete(announcementLikes).where(eq(announcementLikes.id, existing[0].id));
  const [likeRow] = await db.select({ count: sql<number>`count(*)` }).from(announcementLikes).where(eq(announcementLikes.announcementId, announcementId));
  return { liked, likeCount: Number(likeRow?.count ?? 0) };
}

export async function addAnnouncementComment(announcementId: number, accountId: number, body: string) {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.insert(announcementComments).values({ announcementId, accountId, body: body.trim(), status: "visible" });
}

export async function listAdminComments() {
  const db = await getDb();
  if (!db) return [];
  return db.select({ id: announcementComments.id, body: announcementComments.body, status: announcementComments.status, createdAt: announcementComments.createdAt, announcementId: announcementComments.announcementId, announcementTitle: announcements.title, username: localAccounts.username, email: localAccounts.email }).from(announcementComments).innerJoin(announcements, eq(announcementComments.announcementId, announcements.id)).innerJoin(localAccounts, eq(announcementComments.accountId, localAccounts.id)).orderBy(desc(announcementComments.createdAt));
}

export async function setAnnouncementCommentStatus(id: number, status: "visible" | "oculto" | "eliminado") {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.update(announcementComments).set({ status }).where(eq(announcementComments.id, id));
}

export type AnnouncementInput = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "actualizacion" | "evento" | "importante" | "comunidad";
  status: "borrador" | "programado" | "publicado" | "archivado";
  isFeatured: boolean;
  imageUrl?: string | null;
  imageSpoiler?: boolean;
  scheduledFor?: Date | null;
};

export async function listPublishedAnnouncements(limit = 12): Promise<Announcement[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(announcements)
    .where(eq(announcements.status, "publicado"))
    .orderBy(desc(announcements.isFeatured), desc(announcements.publishedAt))
    .limit(limit);
}

export async function getAnnouncementBySlug(slug: string): Promise<Announcement | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(announcements)
    .where(and(eq(announcements.slug, slug), eq(announcements.status, "publicado")))
    .limit(1);
  return result[0];
}

export async function getPublishedAnnouncementById(id: number): Promise<Announcement | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(announcements).where(and(eq(announcements.id, id), eq(announcements.status, "publicado"))).limit(1);
  return result[0];
}

export async function listAdminAnnouncements(): Promise<Announcement[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(announcements).orderBy(desc(announcements.updatedAt));
}

export async function createAnnouncement(input: AnnouncementInput): Promise<Announcement> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  const publishedAt = input.status === "publicado" ? new Date() : null;
  const scheduledFor = input.status === "programado" ? input.scheduledFor ?? null : null;
  await db.insert(announcements).values({ ...input, publishedAt, scheduledFor });
  const result = await db.select().from(announcements).where(eq(announcements.slug, input.slug)).limit(1);
  if (!result[0]) throw new Error("No fue posible crear el anuncio.");
  return result[0];
}

export async function createOrUpdateDiscordAnnouncement(input: { discordMessageId: string; title: string; excerpt: string; content: string; category: "actualizacion" | "evento" | "importante" | "comunidad"; publishedAt: Date; imageUrl: string | null; imageSpoiler: boolean }): Promise<"created" | "updated"> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  const existing = await db.select({ id: announcements.id, imageUrl: announcements.imageUrl, imageSpoiler: announcements.imageSpoiler }).from(announcements).where(eq(announcements.discordMessageId, input.discordMessageId)).limit(1);
  if (existing[0]) {
    await db.update(announcements).set({ title: input.title, excerpt: input.excerpt, content: input.content, category: input.category, imageUrl: input.imageUrl ?? existing[0].imageUrl, imageSpoiler: input.imageUrl ? input.imageSpoiler : existing[0].imageSpoiler, publishedAt: input.publishedAt }).where(eq(announcements.id, existing[0].id));
    return "updated";
  }
  await db.insert(announcements).values({ slug: `discord-${input.discordMessageId}`, title: input.title, excerpt: input.excerpt, content: input.content, category: input.category, status: "publicado", isFeatured: false, imageUrl: input.imageUrl, imageSpoiler: input.imageSpoiler, discordMessageId: input.discordMessageId, publishedAt: input.publishedAt });
  return "created";
}

export async function updateAnnouncement(id: number, input: AnnouncementInput): Promise<Announcement> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  const [current] = await db.select().from(announcements).where(eq(announcements.id, id)).limit(1);
  if (!current) throw new Error("El anuncio no existe.");
  await db
    .update(announcements)
    .set({
      ...input,
      publishedAt: input.status === "publicado" ? current.publishedAt ?? new Date() : input.status === "programado" ? null : current.publishedAt,
      scheduledFor: input.status === "programado" ? input.scheduledFor ?? null : null,
    })
    .where(eq(announcements.id, id));
  const [updated] = await db.select().from(announcements).where(eq(announcements.id, id)).limit(1);
  if (!updated) throw new Error("No fue posible actualizar el anuncio.");
  return updated;
}

export async function archiveAnnouncement(id: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.update(announcements).set({ status: "archivado", isFeatured: false }).where(eq(announcements.id, id));
}

export async function deleteAnnouncement(id: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.transaction(async (tx) => {
    await tx.delete(announcementLikes).where(eq(announcementLikes.announcementId, id));
    await tx.delete(announcementComments).where(eq(announcementComments.announcementId, id));
    await tx.delete(announcements).where(eq(announcements.id, id));
  });
}

export async function publishScheduledAnnouncements(now = new Date()): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.update(announcements).set({ status: "publicado", publishedAt: now, scheduledFor: null }).where(and(eq(announcements.status, "programado"), lte(announcements.scheduledFor, now)));
}

export async function hasAnnouncementScheduleTask(taskUid: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  const result = await db.select({ id: siteSchedules.id }).from(siteSchedules).where(and(eq(siteSchedules.scheduleKey, "publish-announcements"), eq(siteSchedules.scheduleCronTaskUid, taskUid))).limit(1);
  return Boolean(result[0]);
}

export type PreferenceInput = {
  visitorId: string;
  wantsNotifications: boolean;
  important: boolean;
  updates: boolean;
  events: boolean;
  community: boolean;
  browserPermission: string;
  pushEndpoint?: string | null;
  pushP256dh?: string | null;
  pushAuth?: string | null;
};

export async function getNotificationPreference(visitorId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(notificationPreferences).where(eq(notificationPreferences.visitorId, visitorId)).limit(1);
  return result[0];
}

export async function saveNotificationPreference(input: PreferenceInput) {
  const db = await getDb();
  if (!db) throw new Error("La base de datos no está disponible.");
  await db.insert(notificationPreferences).values(input).onDuplicateKeyUpdate({ set: { ...input } });
  return getNotificationPreference(input.visitorId);
}
