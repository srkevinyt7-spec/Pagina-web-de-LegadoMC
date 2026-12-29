import { trpc } from "@/lib/trpc";
import { API_ENABLED, STATIC_MODE } from "@/lib/staticMode";
import { SERVER_IP } from "@/lib/site";
import { Activity, Copy, Users } from "lucide-react";
import { useEffect, useState } from "react";

export default function ServerStatusCard({ compact = false }: { compact?: boolean }) {
  const query = trpc.minecraft.status.useQuery(undefined, { enabled: API_ENABLED, refetchInterval: 60_000 });
  const [directStatus, setDirectStatus] = useState<{ online: boolean; playersOnline: number; playersMax: number; version: string | null; motd: string | null; software: string | null; icon: string | null; checkedAt: string } | null>(null);
  const [directLoading, setDirectLoading] = useState(STATIC_MODE);
  useEffect(() => {
    if (!STATIC_MODE) return;
    let cancelled = false;
    const load = async () => {
      try {
        const response = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(SERVER_IP)}`);
        const data = await response.json() as { online?: boolean; players?: { online?: number; max?: number }; version?: string; motd?: { clean?: string[] }; software?: string; icon?: string };
        if (!cancelled) setDirectStatus({ online: Boolean(data.online), playersOnline: Number(data.players?.online ?? 0), playersMax: Number(data.players?.max ?? 0), version: data.version ?? null, motd: data.motd?.clean?.join(" ") ?? null, software: data.software ?? null, icon: data.icon ?? null, checkedAt: new Date().toISOString() });
      } catch {
        if (!cancelled) setDirectStatus({ online: false, playersOnline: 0, playersMax: 0, version: null, motd: null, software: null, icon: null, checkedAt: new Date().toISOString() });
      } finally { if (!cancelled) setDirectLoading(false); }
    };
    load();
    const timer = window.setInterval(load, 60_000);
    return () => { cancelled = true; window.clearInterval(timer); };
  }, []);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard?.writeText(SERVER_IP);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  const status = STATIC_MODE ? directStatus : query.data;
  const cleanMotd = status?.motd ? status.motd.replace(/[^\p{L}\p{N} ]/gu, " ").replace(/\s+/g, " ").trim() : null;
  return (
    <div className={`rounded-3xl border border-white/10 bg-[#251c0a] ${compact ? "p-5" : "p-7"}`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {status?.icon && <img src={status.icon} alt="Icono del servidor" className="h-11 w-11 rounded-xl [image-rendering:pixelated]" />}<span className={`h-3 w-3 rounded-full ${status?.online ? "bg-[#f2a81d] shadow-[0_0_14px_#f2a81d]" : "bg-[#d97051]"}`} />
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-white/45">Estado del servidor</p><p className="mt-1 font-display text-2xl text-white">{(STATIC_MODE ? directLoading : query.isLoading) ? "Comprobando…" : status?.online ? "Online" : "Sin respuesta"}</p></div>
        </div>
        <Activity className="h-5 w-5 text-[#ffd36b]" />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/[.045] p-4"><p className="text-xs text-white/45">Jugadores</p><p className="mt-1 flex items-center gap-2 font-bold text-white"><Users className="h-4 w-4 text-[#ffd36b]" />{status ? `${status.playersOnline}/${status.playersMax || "—"}` : "—"}</p></div>
        <div className="rounded-2xl bg-white/[.045] p-4"><p className="text-xs text-white/45">Versión</p><p className="mt-1 font-bold text-white">{status?.version ? `${status.version}${status.software ? ` · ${status.software}` : ""}` : "—"}</p></div>
        <div className="rounded-2xl bg-white/[.045] p-4"><p className="text-xs text-white/45">Dirección</p><button onClick={copy} className="mt-1 inline-flex max-w-full items-center gap-2 truncate font-mono text-sm font-bold text-[#ffd36b]" title="Copiar IP"><Copy className="h-3.5 w-3.5 shrink-0" />{copied ? "Copiada" : SERVER_IP}</button></div>
      </div>
      {cleanMotd && <p className="mt-4 text-sm leading-6 text-[#ffe3a4]/80">{cleanMotd}</p>}<p className="mt-4 text-xs text-white/40">Última comprobación: {status?.checkedAt ? new Date(status.checkedAt).toLocaleTimeString("es-VE", { hour: "2-digit", minute: "2-digit" }) : "—"}. Actualización automática cada minuto.</p>
    </div>
  );
}
