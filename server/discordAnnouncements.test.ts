import { describe, expect, it } from "vitest";
import { buildDiscordAnnouncementCandidates } from "./discordAnnouncements";

describe("Discord announcement import", () => {
  it("turns a text post and its following image into one safe announcement", () => {
    const candidates = buildDiscordAnnouncementCandidates([
      { id: "post-1", content: "@everyone **NUEVA SCOREBOARD**\nYa está lista para el servidor.", timestamp: "2026-08-08T16:50:28.000Z", attachments: [] },
      { id: "image-1", content: "", timestamp: "2026-08-08T16:50:38.000Z", attachments: [{ filename: "scoreboard.png", url: "https://cdn.discordapp.com/image.png", content_type: "image/png", size: 3200 }] },
    ]);
    expect(candidates).toHaveLength(1);
    expect(candidates[0]).toMatchObject({ discordMessageId: "post-1", category: "actualizacion", image: { filename: "scoreboard.png" } });
    expect(candidates[0].content).not.toContain("@everyone");
    expect(candidates[0].content).not.toContain("**");
    expect(candidates[0].content).not.toContain("NUEVA SCOREBOARD");
    expect(candidates[0].excerpt).toBe("Ya está lista para el servidor.");
  });

  it("does not attach distant files or videos as announcement images", () => {
    const candidates = buildDiscordAnnouncementCandidates([
      { id: "post-2", content: "La arena PvP ha llegado.", timestamp: "2026-08-08T16:22:45.000Z", attachments: [] },
      { id: "video-1", content: "", timestamp: "2026-08-08T16:23:02.000Z", attachments: [{ filename: "demo.mp4", url: "https://cdn.discordapp.com/demo.mp4", content_type: "video/mp4", size: 3200 }] },
    ]);
    expect(candidates[0].image).toBeUndefined();
  });
});
