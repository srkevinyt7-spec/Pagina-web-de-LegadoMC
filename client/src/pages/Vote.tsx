import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { Check, ExternalLink, Sparkles, Trophy, Vote as VoteIcon } from "lucide-react";
import { useEffect, useState } from "react";

const voteSites = [
  {
    id: "minecraft-mp",
    name: "Minecraft-MP",
    description: "Una de las listas clásicas de servidores. Vota y vuelve al juego a reclamar tu recompensa.",
    url: "https://minecraft-mp.com/server-s368655",
  },
  {
    id: "minecraftservers-org",
    name: "MinecraftServers.org",
    description: "Directorio internacional de servidores de Minecraft. Tu voto impulsa a LegadoMC en el ranking.",
    url: "https://minecraftservers.org/server/692397",
  },
  {
    id: "minecraft-server-list",
    name: "Minecraft-Server-List",
    description: "Otra lista donde LegadoMC compite cada día. Suma tu voto y gana Vote Key + XP.",
    url: "https://minecraft-server-list.com/server/524372/",
  },
];

function todayKey() {
  return new Date().toLocaleDateString("en-CA");
}

function loadVotes(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(`legadomc-votes-${todayKey()}`) ?? "{}") as Record<string, boolean>;
  } catch {
    return {};
  }
}

export default function Vote() {
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  useEffect(() => setVoted(loadVotes()), []);
  const count = voteSites.filter((site) => voted[site.id]).length;

  const persist = (next: Record<string, boolean>) => {
    setVoted(next);
    try {
      localStorage.setItem(`legadomc-votes-${todayKey()}`, JSON.stringify(next));
    } catch {
      // El registro es solo una ayuda visual en este navegador.
    }
  };
  // Paso 1: solo abre el sitio de votos. NO marca nada.
  const handleVote = (site: (typeof voteSites)[number]) => {
    window.open(site.url, "_blank", "noopener,noreferrer");
  };
  // Paso 2: el jugador confirma manualmente que ya votó.
  const markVoted = (site: (typeof voteSites)[number]) => persist({ ...voted, [site.id]: true });
  const unmarkVoted = (site: (typeof voteSites)[number]) => persist({ ...voted, [site.id]: false });

  return (
    <div className="min-h-screen bg-[#171106] text-white">
      <SiteHeader />
      <main className="pt-20">
        <section className="relative overflow-hidden border-b border-white/10 bg-[#241a09] py-20">
          <div className="absolute -left-16 top-0 h-64 w-64 rounded-full bg-[#f5a524]/10 blur-3xl" />
          <div className="container relative text-center">
            <p className="eyebrow">Sistema de votos</p>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl">Vota por LegadoMC</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
              Cada voto en las listas de servidores da <span className="font-bold text-[#ffe3a4]">Vote Key y XP</span> dentro del servidor — el mismo sistema que el comando <span className="font-bold text-[#ffe3a4]">/votar</span> en el juego. Vota en los 3 sitios, vuelve a jugar y reclama tu recompensa.
            </p>
            <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-white/10 bg-black/20 p-5 text-left">
              <div className="flex items-center justify-between gap-4">
                <p className="inline-flex items-center gap-2 font-bold text-white"><Trophy className="h-5 w-5 text-[#ffd36b]" />Votos de hoy</p>
                <span className="font-display text-2xl text-[#ffd36b]">{count}/3</span>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={3}>
                <div className="h-full rounded-full bg-gradient-to-r from-[#f5a524] to-[#ffd36b] transition-all duration-500" style={{ width: `${(count / voteSites.length) * 100}%` }} />
              </div>
              <p className="mt-3 text-xs leading-5 text-white/45">Al dar clic en “Votar ahora” no se marca nada: usa el botón “Ya voté” solo después de completar tu voto en la página del sitio. El registro diario se guarda en tu navegador y se reinicia cada día; la recompensa real (Vote Key + XP) la valida el servidor al recibir el voto.</p>
            </div>
          </div>
        </section>
        <section className="container py-14 sm:py-16">
          <div className="grid gap-5 md:grid-cols-3">
            {voteSites.map((site) => {
              const done = Boolean(voted[site.id]);
              return (
                <article key={site.id} className={`flex min-w-0 flex-col rounded-3xl border p-7 transition hover:-translate-y-1 ${done ? "border-[#ffd36b]/50 bg-[#332508]" : "border-white/10 bg-[#251c0a] hover:bg-[#2b200d]"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f5a524]/15 text-[#ffd36b]"><VoteIcon className="h-5 w-5" /></span>
                    {done && <span className="inline-flex items-center gap-1 rounded-full bg-[#f2a81d] px-3 py-1 text-xs font-extrabold text-[#1d1503]"><Check className="h-3.5 w-3.5" />Votado hoy</span>}
                  </div>
                  <h2 className="mt-6 font-display text-2xl leading-tight">{site.name}</h2>
                  <p className="mt-3 text-sm leading-6 text-white/60">{site.description}</p>
                  <div className="mt-auto flex gap-2 pt-6"><button type="button" onClick={() => handleVote(site)} className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition ${done ? "border border-[#ffd36b]/40 bg-white/[.04] text-[#ffe3a4] hover:bg-white/[.08]" : "bg-[#f2a81d] text-[#1d1503] shadow-lg shadow-[#f5a524]/15 hover:-translate-y-0.5 hover:bg-[#ffc94d]"}`}>
                    {done ? <><Check className="h-4 w-4" />Votar otra vez</> : <><Sparkles className="h-4 w-4" />Votar ahora<ExternalLink className="h-4 w-4" /></>}</button>{done ? <button type="button" onClick={() => unmarkVoted(site)} className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-transparent px-3 py-3 text-xs font-bold text-white/55 transition hover:bg-white/[.06] hover:text-white">Desmarcar</button> : <button type="button" onClick={() => markVoted(site)} className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ffd36b]/40 bg-[#ffd36b]/10 px-4 py-3 text-sm font-extrabold text-[#ffe3a4] transition hover:bg-[#ffd36b]/20"><Check className="h-4 w-4" />Ya voté</button>}</div>
                </article>
              );
            })}
          </div>
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-dashed border-white/20 bg-white/[.035] px-8 py-10 text-center">
            <Trophy className="mx-auto h-9 w-9 text-[#ffd36b]" />
            <h2 className="mt-4 font-display text-3xl">¿Cómo reclamo la recompensa?</h2>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Vota en cada sitio y entra al servidor: tu Vote Key y tu XP se entregan con el sistema de votos del juego (el mismo de <span className="font-bold text-[#ffe3a4]">/votar</span> dentro del servidor). Si un sitio tarda en registrar el voto, espera unos segundos y vuelve a entrar.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
