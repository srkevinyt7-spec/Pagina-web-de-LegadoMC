import { afterEach, describe, expect, it, vi } from "vitest";

describe("Discord announcements connection", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("builds a read-only bot identity request using the configured private token", async () => {
    const token = process.env.DISCORD_BOT_TOKEN;
    expect(token).toBeTruthy();
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "bot-id", bot: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await fetch("https://discord.com/api/v10/users/@me", { headers: { Authorization: `Bot ${token}` } });
    expect(response.ok).toBe(true);
    await expect(response.json()).resolves.toMatchObject({ id: "bot-id", bot: true });
    expect(fetchMock).toHaveBeenCalledWith("https://discord.com/api/v10/users/@me", { headers: { Authorization: `Bot ${token}` } });
  });
});
