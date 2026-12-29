import { DISCORD_URL, SERVER_IP, X_URL } from "@/lib/site";
import { canViewAdministration } from "@/lib/navigation";
import { useAuth } from "@/_core/hooks/useAuth";
import { Heart, Swords } from "lucide-react";
import { Link } from "wouter";
import { copyServerIp } from "./SiteHeader";

export default function SiteFooter() {
  const { user } = useAuth();
  return (
    <footer className="border-t border-white/10 bg-[#141007] py-12 text-white/60">
      <div className="container grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <div className="flex items-center gap-2 text-white"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f5a524] text-[#1a210f]"><Swords className="h-4 w-4" /></span><span className="font-display text-xl">Legado<span className="text-[#ffd36b]">MC</span></span></div>
          <p className="mt-4 max-w-sm text-sm leading-6">Survival en difícil (Purpur 1.21.11) para Java y Bedrock, construido paso a paso por su comunidad.</p>
          <button onClick={copyServerIp} className="mt-5 font-mono text-sm text-[#ffd36b] underline decoration-[#ffd36b]/30 underline-offset-4">{SERVER_IP}</button>
        </div>
        <div><p className="text-sm font-bold uppercase tracking-[.15em] text-white/45">Explora</p><div className="mt-4 flex flex-col gap-2.5 text-sm"><Link href="/novedades" className="hover:text-[#ffd36b]">Novedades</Link><Link href="/eventos" className="hover:text-[#ffd36b]">Eventos</Link><Link href="/guia" className="hover:text-[#ffd36b]">Guía</Link><Link href="/normas" className="hover:text-[#ffd36b]">Normas</Link><Link href="/votar" className="hover:text-[#ffd36b]">Votar</Link><Link href="/#como-jugar" className="hover:text-[#ffd36b]">Cómo jugar</Link></div></div>
        <div><p className="text-sm font-bold uppercase tracking-[.15em] text-white/45">Comunidad</p><div className="mt-4 flex flex-col gap-2.5 text-sm"><a href={DISCORD_URL} target="_blank" rel="noreferrer" className="hover:text-[#f2a81d]">Discord oficial</a><a href={X_URL} target="_blank" rel="noreferrer" className="hover:text-[#ffd36b]">X @LegadoMCNetwork</a><Link href="/tienda" className="hover:text-[#ffd36b]">Apoyar el servidor</Link>{canViewAdministration(user) && <Link href="/admin" className="text-white/35 hover:text-white/70">Administración</Link>}</div></div>
      </div>
      <div className="container mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"><p>LegadoMC no está afiliado ni asociado con Mojang AB o Microsoft.</p><p className="flex items-center gap-1">Hecho con <Heart className="h-3 w-3 fill-[#f5a524] text-[#f5a524]" /> para una comunidad en crecimiento.</p></div>
    </footer>
  );
}
