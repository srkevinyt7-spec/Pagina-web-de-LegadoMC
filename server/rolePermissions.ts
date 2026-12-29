import type { LocalRole } from "../drizzle/schema";
import type { PermissionKey } from "../shared/staffAccess";
import { parsePermissionKeys } from "../shared/staffAccess";

export const staffRoles: LocalRole[] = ["moderador", "administrador", "fundador"];
export const accountAdminRoles: LocalRole[] = ["administrador", "fundador"];

export function canManageAnnouncements(role: LocalRole | undefined, isOwner = false) {
  return isOwner || (role ? staffRoles.includes(role) : false);
}

export function canManageAccounts(role: LocalRole | undefined, isOwner = false) {
  return isOwner || (role ? accountAdminRoles.includes(role) : false);
}

export function canAssignRole(actorRole: LocalRole | undefined, nextRole: LocalRole, isOwner = false) {
  if (isOwner || actorRole === "fundador") return true;
  return actorRole === "administrador" && ["miembro", "moderador"].includes(nextRole);
}

export function hasPermission(account: { permissionKeys: string | null; staffRole: string } | null | undefined, permission: PermissionKey, isOwner = false) {
  if (isOwner) return true;
  if (!account) return false;
  const permissions = parsePermissionKeys(account.permissionKeys);
  return account.staffRole === "fundador" || permissions.includes("founder.all") || permissions.includes(permission);
}
