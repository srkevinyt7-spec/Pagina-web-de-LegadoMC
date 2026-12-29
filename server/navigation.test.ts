import { describe, expect, it } from "vitest";
import { canViewAdministration, primaryNavigation } from "../client/src/lib/navigation";

describe("administration navigation", () => {
  it("shows only to accounts that can access the management area", () => {
    expect(canViewAdministration(null)).toBe(false);
    expect(canViewAdministration({ role: "miembro", authProvider: "local" })).toBe(false);
    expect(canViewAdministration({ role: "moderador", authProvider: "local" })).toBe(true);
    expect(canViewAdministration({ role: "administrador", authProvider: "local" })).toBe(true);
    expect(canViewAdministration({ role: "fundador", authProvider: "web" })).toBe(true);
  });

  it("places Administration immediately before Account for authorized roles", () => {
    const authorized = primaryNavigation({ role: "administrador", authProvider: "local" }, "/mi-cuenta");
    expect(authorized.slice(-2)).toEqual([{ href: "/admin", label: "Administración" }, { href: "/mi-cuenta", label: "Cuenta" }]);
    expect(primaryNavigation({ role: "miembro", authProvider: "local" }, "/mi-cuenta").map(item => item.label)).not.toContain("Administración");
  });
});
