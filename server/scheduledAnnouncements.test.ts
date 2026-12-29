import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  authenticateRequest: vi.fn(),
  hasAnnouncementScheduleTask: vi.fn(),
  publishScheduledAnnouncements: vi.fn(),
}));

vi.mock("./db", () => ({
  hasAnnouncementScheduleTask: mocks.hasAnnouncementScheduleTask,
  publishScheduledAnnouncements: mocks.publishScheduledAnnouncements,
}));

vi.mock("./_core/sdk", () => ({
  sdk: { authenticateRequest: mocks.authenticateRequest },
}));

const { registerScheduledAnnouncementRoutes } = await import("./scheduledAnnouncements");

type RouteHandler = (req: Record<string, unknown>, res: { status: ReturnType<typeof vi.fn>; json: ReturnType<typeof vi.fn> }) => Promise<unknown>;

function getHandler(): RouteHandler {
  let handler: RouteHandler | undefined;
  registerScheduledAnnouncementRoutes({
    post: (_path: string, callback: RouteHandler) => {
      handler = callback;
    },
  } as never);
  if (!handler) throw new Error("No se registró la ruta programada.");
  return handler;
}

function createResponse() {
  const response = {
    status: vi.fn(),
    json: vi.fn(),
  };
  response.status.mockReturnValue(response);
  return response;
}

describe("publicador programado de anuncios", () => {
  beforeEach(() => vi.clearAllMocks());

  it("publica cuando la tarea cron está registrada", async () => {
    mocks.authenticateRequest.mockResolvedValue({ isCron: true, taskUid: "task-autorizada" });
    mocks.hasAnnouncementScheduleTask.mockResolvedValue(true);
    const response = createResponse();

    await getHandler()({ originalUrl: "/api/scheduled/publish-announcements" }, response);

    expect(mocks.hasAnnouncementScheduleTask).toHaveBeenCalledWith("task-autorizada");
    expect(mocks.publishScheduledAnnouncements).toHaveBeenCalledOnce();
    expect(response.json).toHaveBeenCalledWith({ ok: true });
  });

  it("no publica si la tarea cron no está registrada", async () => {
    mocks.authenticateRequest.mockResolvedValue({ isCron: true, taskUid: "task-ajena" });
    mocks.hasAnnouncementScheduleTask.mockResolvedValue(false);
    const response = createResponse();

    await getHandler()({ originalUrl: "/api/scheduled/publish-announcements" }, response);

    expect(mocks.publishScheduledAnnouncements).not.toHaveBeenCalled();
    expect(response.json).toHaveBeenCalledWith({ ok: true, skipped: "orphan" });
  });
});
