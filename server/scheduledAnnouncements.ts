import type { Express, Request, Response } from "express";
import { hasAnnouncementScheduleTask, publishScheduledAnnouncements } from "./db";
import { sdk } from "./_core/sdk";

export function registerScheduledAnnouncementRoutes(app: Express) {
  app.post("/api/scheduled/publish-announcements", async (req: Request, res: Response) => {
    try {
      const user = await sdk.authenticateRequest(req);
      if (!user.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only" });
      if (!await hasAnnouncementScheduleTask(user.taskUid)) return res.json({ ok: true, skipped: "orphan" });
      await publishScheduledAnnouncements();
      return res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error desconocido";
      return res.status(500).json({ error: message, context: { url: req.originalUrl }, timestamp: new Date().toISOString() });
    }
  });
}
