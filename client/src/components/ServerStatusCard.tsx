import { trpc } from "@/lib/trpc";
import { SERVER_IP } from "@/lib/site";
import { Activity, Copy, Users } from "lucide-react";
import { useState } from "react";

export default function ServerStatusCard({ compact = false }: { compact?: boolean }) {
  const query = trpc.minecraft.status.useQuery(undefined, { refetchInterval: 60_000 });
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard?.writeText(SERVER_IP);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  const status = query.data;
  return (
    <div className={`rounded-3xl border border-white/10 bg-[#182315] ${compact ? "p-5" : "p-7"}`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`h-3 w-3 rounded-full ${status?.online ? "bg-[#70b653] shadow-[0_0_14px_#70b653]" : "bg-[#d97051]"}`} />
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-white/45">Estado del servidor</p><p className="mt-1 font-display text-2xl text-white">{query.isLoading ? "Comprobando…" : status?.online ? "Online" : "Sin respuesta"}</p></div>
        </div>
        <Activity className="h-5 w-5 text-[#ffd36b]" />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/[.045] p-4"><p className="text-xs text-white/45">Jugadores</p><p className="mt-1 flex items-center gap-2 font-bold text-white"><Users className="h-4 w-4 text-[#9bdc7b]" />{status ? `${status.playersOnline}/${status.playersMax || "—"}` : "—"}</p></div>
        <div className="rounded-2xl bg-white/[.045] p-4"><p className="text-xs text-white/45">Versión</p><p className="mt-1 font-bold text-white">{status?.version ?? "—"}</p></div>
        <div className="rounded-2xl bg-white/[.045] p-4"><p className="text-xs text-white/45">Dirección</p><button onClick={copy} className="mt-1 inline-flex max-w-full items-center gap-2 truncate font-mono text-sm font-bold text-[#ffd36b]" title="Copiar IP"><Copy className="h-3.5 w-3.5 shrink-0" />{copied ? "Copiada" : SERVER_IP}</button></div>
      </div>
      <p className="mt-4 text-xs text-white/40">Última comprobación: {status?.checkedAt ? new Date(status.checkedAt).toLocaleTimeString("es-VE", { hour: "2-digit", minute: "2-digit" }) : "—"}. Actualización automática cada minuto.</p>
    </div>
  );
}
