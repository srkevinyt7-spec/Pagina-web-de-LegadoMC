import { DISCORD_URL, SERVER_IP } from "@/lib/site";
import { Bell, Copy, Menu, Swords, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";
import { NotificationBell } from "./NotificationBell";
import { trpc } from "@/lib/trpc";
import { API_ENABLED, STATIC_MODE } from "@/lib/staticMode";
import { useLocalUser } from "@/lib/localAuth";
import { primaryNavigation } from "@/lib/navigation";

export function copyServerIp() {
  navigator.clipboard.writeText(SERVER_IP).then(
    () => toast.success("IP copiada", { description: SERVER_IP }),
    () => toast.error("No se pudo copiar la IP. Inténtalo de nuevo."),
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const localUser = useLocalUser();
  const account = trpc.auth.me.useQuery(undefined, { enabled: API_ENABLED });
  const effectiveUser = STATIC_MODE ? localUser : account.data;
  const accountHref = effectiveUser ? "/mi-cuenta" as const : "/cuenta" as const;
  const navigation = primaryNavigation(effectiveUser, accountHref);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#11190f]/80 backdrop-blur-xl">
      <div className="container flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#ffd36b]/30 bg-[#f5a524] text-[#18200f] shadow-[0_8px_24px_rgba(245,165,36,.25)] transition-transform duration-200 group-hover:-rotate-6">
            <Swords className="h-5 w-5" />
          </span>
          <span className="font-display text-xl tracking-tight text-white">Legado<span className="text-[#ffd36b]">MC</span></span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${(item.href === "/admin" ? location.startsWith("/admin") : location === item.href) ? "text-[#ffd36b]" : "text-white/70 hover:bg-white/5 hover:text-white"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <NotificationBell />
          <button onClick={copyServerIp} className="group inline-flex items-center gap-2 rounded-xl border border-[#ffd36b]/30 bg-[#ffd36b]/10 px-3.5 py-2.5 text-sm font-bold text-[#ffe6a7] transition hover:-translate-y-0.5 hover:bg-[#ffd36b]/20">
            <Copy className="h-4 w-4" />
            <span className="hidden xl:inline">Copiar IP</span>
            <span className="xl:hidden">IP</span>
          </button>
          <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="rounded-xl bg-[#70b653] px-4 py-2.5 text-sm font-extrabold text-[#0f1b0c] shadow-[0_8px_20px_rgba(112,182,83,.22)] transition hover:-translate-y-0.5 hover:bg-[#8dcb6f]">
            Discord
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white lg:hidden" aria-label="Abrir menú">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#11190f] px-5 pb-5 pt-3 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1" aria-label="Navegación móvil">
            {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`rounded-xl px-3 py-3 font-semibold ${(item.href === "/admin" ? location.startsWith("/admin") : location === item.href) ? "bg-white/5 text-[#ffd36b]" : "text-white/80 hover:bg-white/5 hover:text-[#ffd36b]"}`}>{item.label}</Link>)}
            <div className="mt-2 flex gap-2 border-t border-white/10 pt-4 sm:hidden">
              <button onClick={copyServerIp} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#ffd36b] px-3 py-3 font-bold text-[#1b220f]"><Copy className="h-4 w-4" />Copiar IP</button>
              <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="flex-1 rounded-xl bg-[#70b653] px-3 py-3 text-center font-bold text-[#0f1b0c]">Discord</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
