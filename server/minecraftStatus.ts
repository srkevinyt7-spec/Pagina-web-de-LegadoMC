const SERVER_IP = "ext3.bytte.cloud:8742";

export type MinecraftStatus = {
  online: boolean;
  playersOnline: number;
  playersMax: number;
  version: string | null;
  motd: string | null;
  checkedAt: string;
  address: string;
};

const STATUS_URL = `https://api.mcsrvstat.us/3/${encodeURIComponent(SERVER_IP)}`;

export async function getMinecraftStatus(): Promise<MinecraftStatus> {
  const checkedAt = new Date().toISOString();
  try {
    const response = await fetch(STATUS_URL, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(6500) });
    if (!response.ok) throw new Error(`Status provider returned ${response.status}`);
    const data = await response.json() as { online?: boolean; players?: { online?: number; max?: number }; version?: string; motd?: { clean?: string[] } };
    return {
      online: Boolean(data.online),
      playersOnline: Number(data.players?.online ?? 0),
      playersMax: Number(data.players?.max ?? 0),
      version: data.version ?? null,
      motd: data.motd?.clean?.join(" ") ?? null,
      checkedAt,
      address: SERVER_IP,
    };
  } catch {
    return { online: false, playersOnline: 0, playersMax: 0, version: null, motd: null, checkedAt, address: SERVER_IP };
  }
}
