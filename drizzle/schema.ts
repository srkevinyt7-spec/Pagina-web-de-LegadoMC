import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const localRoles = ["miembro", "moderador", "administrador", "fundador"] as const;

export const localAccounts = mysqlTable("local_accounts", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 32 }).notNull().unique(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  role: mysqlEnum("role", localRoles).default("miembro").notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  bio: varchar("bio", { length: 180 }).default("").notNull(),
  avatarUrl: text("avatarUrl"),
  staffRole: varchar("staffRole", { length: 64 }).default("miembros").notNull(),
  permissionKeys: text("permissionKeys"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn"),
});

export const announcementCategories = ["actualizacion", "evento", "importante", "comunidad"] as const;
export const announcementStatuses = ["borrador", "programado", "publicado", "archivado"] as const;

export const announcements = mysqlTable("announcements", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  title: varchar("title", { length: 180 }).notNull(),
  excerpt: varchar("excerpt", { length: 320 }).notNull(),
  content: text("content").notNull(),
  category: mysqlEnum("category", announcementCategories).notNull(),
  status: mysqlEnum("status", announcementStatuses).default("borrador").notNull(),
  isFeatured: boolean("isFeatured").default(false).notNull(),
  imageUrl: text("imageUrl"),
  imageSpoiler: boolean("imageSpoiler").default(false).notNull(),
  discordMessageId: varchar("discordMessageId", { length: 32 }).unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  publishedAt: timestamp("publishedAt"),
  scheduledFor: timestamp("scheduledFor"),
});

export const siteSchedules = mysqlTable("site_schedules", {
  id: int("id").autoincrement().primaryKey(),
  scheduleKey: varchar("scheduleKey", { length: 64 }).notNull().unique(),
  scheduleCronTaskUid: varchar("scheduleCronTaskUid", { length: 65 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const commentStatuses = ["visible", "oculto", "eliminado"] as const;

export const announcementLikes = mysqlTable("announcement_likes", {
  id: int("id").autoincrement().primaryKey(),
  announcementId: int("announcementId").notNull(),
  accountId: int("accountId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [uniqueIndex("announcement_likes_account_unique").on(table.announcementId, table.accountId)]);

export const announcementComments = mysqlTable("announcement_comments", {
  id: int("id").autoincrement().primaryKey(),
  announcementId: int("announcementId").notNull(),
  accountId: int("accountId").notNull(),
  body: varchar("body", { length: 600 }).notNull(),
  status: mysqlEnum("status", commentStatuses).default("visible").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const notificationPreferences = mysqlTable("notification_preferences", {
  id: int("id").autoincrement().primaryKey(),
  visitorId: varchar("visitorId", { length: 80 }).notNull().unique(),
  wantsNotifications: boolean("wantsNotifications").default(false).notNull(),
  important: boolean("important").default(true).notNull(),
  updates: boolean("updates").default(false).notNull(),
  events: boolean("events").default(false).notNull(),
  community: boolean("community").default(false).notNull(),
  browserPermission: varchar("browserPermission", { length: 24 }).default("default").notNull(),
  pushEndpoint: text("pushEndpoint"),
  pushP256dh: text("pushP256dh"),
  pushAuth: text("pushAuth"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Announcement = typeof announcements.$inferSelect;
export type AnnouncementLike = typeof announcementLikes.$inferSelect;
export type AnnouncementComment = typeof announcementComments.$inferSelect;
export type NewAnnouncement = typeof announcements.$inferInsert;
export type NotificationPreference = typeof notificationPreferences.$inferSelect;
export type LocalAccount = typeof localAccounts.$inferSelect;
export type LocalRole = (typeof localRoles)[number];
