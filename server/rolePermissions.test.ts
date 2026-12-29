import { describe, expect, it } from "vitest";
import { canAssignRole, canManageAccounts, canManageAnnouncements } from "./rolePermissions";

describe("role hierarchy", () => {
  it("limits announcement management to staff ranks", () => {
    expect(canManageAnnouncements("miembro")).toBe(false);
    expect(canManageAnnouncements("moderador")).toBe(true);
    expect(canManageAnnouncements("fundador")).toBe(true);
  });

  it("limits account management to administrators and founders", () => {
    expect(canManageAccounts("moderador")).toBe(false);
    expect(canManageAccounts("administrador")).toBe(true);
    expect(canManageAccounts("fundador")).toBe(true);
  });

  it("prevents an administrator from granting administrator or founder", () => {
    expect(canAssignRole("administrador", "moderador")).toBe(true);
    expect(canAssignRole("administrador", "administrador")).toBe(false);
    expect(canAssignRole("administrador", "fundador")).toBe(false);
    expect(canAssignRole("fundador", "fundador")).toBe(true);
  });
});
