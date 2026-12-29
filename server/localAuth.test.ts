import { describe, expect, it } from "vitest";
import { createLocalSession, hashPassword, readCookie, verifyLocalSession, verifyPassword } from "./localAuth";

describe("local account security helpers", () => {
  it("hashes passwords without preserving the original value", async () => {
    const hash = await hashPassword("UnaClaveSegura123");
    expect(hash).not.toContain("UnaClaveSegura123");
    await expect(verifyPassword("UnaClaveSegura123", hash)).resolves.toBe(true);
    await expect(verifyPassword("otra-clave", hash)).resolves.toBe(false);
  });

  it("creates and verifies a local account session", async () => {
    const token = await createLocalSession(42);
    await expect(verifyLocalSession(token)).resolves.toEqual({ accountId: 42 });
  });

  it("reads only the requested cookie from a header", () => {
    expect(readCookie("other=value; legadomc-local-session=abc123", "legadomc-local-session")).toBe("abc123");
  });
});
