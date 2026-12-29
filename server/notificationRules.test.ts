import { describe, expect, it } from "vitest";
import { isPublicAnnouncement, shouldDeliverAnnouncement } from "./notificationRules";

const basePreferences = {
  wantsNotifications: true,
  important: true,
  updates: false,
  events: true,
  community: false,
};

describe("announcement visibility and voluntary delivery", () => {
  it("shows only published announcements to public visitors", () => {
    expect(isPublicAnnouncement("publicado")).toBe(true);
    expect(isPublicAnnouncement("borrador")).toBe(false);
    expect(isPublicAnnouncement("archivado")).toBe(false);
  });

  it("sends only categories selected by a consenting visitor", () => {
    expect(shouldDeliverAnnouncement("importante", basePreferences)).toBe(true);
    expect(shouldDeliverAnnouncement("evento", basePreferences)).toBe(true);
    expect(shouldDeliverAnnouncement("actualizacion", basePreferences)).toBe(false);
    expect(shouldDeliverAnnouncement("comunidad", basePreferences)).toBe(false);
  });

  it("never sends when a visitor disabled notifications", () => {
    expect(shouldDeliverAnnouncement("importante", { ...basePreferences, wantsNotifications: false })).toBe(false);
  });
});
