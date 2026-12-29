import { Bell, BellRing, Check, Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { API_ENABLED, STATIC_MODE } from "@/lib/staticMode";

type Preferences = { important: boolean; updates: boolean; events: boolean; community: boolean };
const initialPreferences: Preferences = { important: true, updates: false, events: false, community: false };

function visitorKey() {
  const current = localStorage.getItem("legadomc-visitor-id");
  if (current) return current;
  const next = crypto.randomUUID();
  localStorage.setItem("legadomc-visitor-id", next);
  return next;
}

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [visitorId, setVisitorId] = useState("");
  const [preferences, setPreferences] = useState<Preferences>(initialPreferences);
  const [enabled, setEnabled] = useState(false);
  const existing = trpc.notificationPreferences.get.useQuery({ visitorId }, { enabled: API_ENABLED && Boolean(visitorId) });
  const save = trpc.notificationPreferences.save.useMutation();

  useEffect(() => setVisitorId(visitorKey()), []);
  useEffect(() => {
    if (existing.data) {
      setEnabled(existing.data.wantsNotifications);
      setPreferences({ important: existing.data.important, updates: existing.data.updates, events: existing.data.events, community: existing.data.community });
    }
  }, [existing.data]);

  const persist = async (nextEnabled = enabled, nextPreferences = preferences, requestPermission = false) => {
    let browserPermission = typeof Notification === "undefined" ? "unsupported" : Notification.permission;
    if (requestPermission && typeof Notification !== "undefined" && Notification.permission === "default") browserPermission = await Notification.requestPermission();
    const canEnable = nextEnabled && browserPermission !== "denied" && browserPermission !== "unsupported";
    await save.mutateAsync({ visitorId, wantsNotifications: canEnable, ...nextPreferences, browserPermission });
    setEnabled(canEnable);
    if (nextEnabled && !canEnable) toast.error("El navegador no permitió los avisos.", { description: "Puedes cambiarlos desde la configuración del navegador." });
    else toast.success(canEnable ? "Preferencias de avisos guardadas" : "Avisos desactivados");
  };

  if (STATIC_MODE) return null;

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white/80 transition hover:bg-white/10 hover:text-[#ffd36b]" aria-label="Preferencias de avisos">
        {enabled ? <BellRing className="h-4.5 w-4.5 text-[#ffd36b]" /> : <Bell className="h-4.5 w-4.5" />}
        {enabled && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#f2a81d]" />}
      </button>
      {open && (
        <div className="absolute right-0 top-12 w-[min(24rem,calc(100vw-2rem))] rounded-2xl border border-white/12 bg-[#241a09] p-5 shadow-2xl shadow-black/40">
          <div className="mb-4 flex items-start justify-between gap-3"><div><p className="font-display text-lg text-white">Novedades a tu manera</p><p className="mt-1 text-xs leading-5 text-white/60">Elige qué avisos quieres recibir. Puedes cambiarlos cuando quieras.</p></div><button onClick={() => setOpen(false)} className="text-white/45 hover:text-white"><X className="h-4 w-4" /></button></div>
          <div className="space-y-2.5">
            {([['important','Solo importantes'],['updates','Actualizaciones'],['events','Eventos'],['community','Comunidad']] as const).map(([key, label]) => <label key={key} className="flex cursor-pointer items-center justify-between rounded-xl border border-white/8 bg-white/[.03] px-3.5 py-3 text-sm text-white/85"><span>{label}</span><input type="checkbox" checked={preferences[key]} onChange={(event) => setPreferences({ ...preferences, [key]: event.target.checked })} className="h-4 w-4 accent-[#f5a524]" /></label>)}
          </div>
          <div className="mt-4 flex gap-2">
            <button disabled={save.isPending || !visitorId} onClick={() => persist(!enabled, preferences, !enabled)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#ffd36b] px-3 py-2.5 text-sm font-extrabold text-[#1a210f] transition hover:bg-[#ffe296] disabled:opacity-60">
              {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : enabled ? <X className="h-4 w-4" /> : <BellRing className="h-4 w-4" />}{enabled ? "Desactivar" : "Activar avisos"}
            </button>
            {enabled && <button disabled={save.isPending} onClick={() => persist(true, preferences)} className="grid w-11 place-items-center rounded-xl border border-white/10 text-[#ffd36b] hover:bg-white/5" aria-label="Guardar preferencias"><Check className="h-4 w-4" /></button>}
          </div>
          <p className="mt-3 text-[11px] leading-4 text-white/40">Los avisos del navegador requieren tu permiso. No se activa nada sin tu consentimiento.</p>
        </div>
      )}
    </div>
  );
}
