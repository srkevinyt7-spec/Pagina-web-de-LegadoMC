import { describe, expect, it } from "vitest";
import { z } from "zod";

const slugSchema = z.string().min(3).max(180).regex(/^[a-z0-9-]+$/);

describe("announcement content rules", () => {
  it("accepts a Spanish URL-friendly slug", () => {
    expect(slugSchema.safeParse("mina-pvp-nuevos-minerales").success).toBe(true);
  });

  it("rejects slugs with spaces or uppercase characters", () => {
    expect(slugSchema.safeParse("Nueva Mina").success).toBe(false);
  });

  it("keeps the notification categories explicit", () => {
    const categories = ["importante", "actualizacion", "evento", "comunidad"];
    expect(categories).toContain("importante");
    expect(categories).toContain("evento");
  });
});

