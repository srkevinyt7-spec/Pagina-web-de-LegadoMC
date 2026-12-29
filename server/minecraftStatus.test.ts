import { afterEach, describe, expect, it, vi } from "vitest";
import { getMinecraftStatus } from "./minecraftStatus";

afterEach(() => vi.unstubAllGlobals());

describe("minecraft status", () => {
  it("normalizes a real provider response into a safe public shape", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      online: true,
      players: { online: 2, max: 100 },
      version: "1.21.11",
      motd: { clean: ["LEGADOMC NETWORK"] },
    }), { status: 200, headers: { "content-type": "application/json" } })));
    const result = await getMinecraftStatus();
    expect(result).toMatchObject({ address: "ext3.bytte.cloud:8742", online: true, playersOnline: 2, playersMax: 100, version: "1.21.11", motd: "LEGADOMC NETWORK" });
    expect(typeof result.checkedAt).toBe("string");
  });

  it("returns offline safely when the provider fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network unavailable")));
    const result = await getMinecraftStatus();
    expect(result).toMatchObject({ address: "ext3.bytte.cloud:8742", online: false, playersOnline: 0, playersMax: 0 });
  });
});
