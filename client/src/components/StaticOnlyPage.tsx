import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { DISCORD_URL } from "@/lib/site";
import { ArrowRight, ServerOff } from "lucide-react";
import { Link } from "wouter";

// Pagina de aviso para secciones que necesitan el servidor (cuentas,
// panel de administracion, comentarios). En GitHub Pages no hay backend,
// asi que en vez de mostrar errores se explica la situacion con claridad.
export default function StaticOnlyPage() {
  return (
    <div className="min-h-screen bg-[#10180e] text-white">
      <SiteHeader />
      <main className="pt-20">
        <section className="container py-16 sm:py-20">
          <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-white/20 bg-white/[.035] px-8 py-14 text-center">
            <ServerOff className="mx-auto h-9 w-9 text-[#ffd36b]" />
            <h1 className="mt-5 font-display text-3xl">El panel del staff va en la versión completa</h1>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Las cuentas personales ya funcionan en esta versión de GitHub Pages (se guardan en tu navegador y sirven para comentar), pero la administración del staff necesita el servidor real con base de datos por seguridad.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ffd36b] px-5 py-3 text-sm font-extrabold text-[#17200e] transition hover:-translate-y-0.5"
              >
                Ir al inicio <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-white/[.08]"
              >
                Ir al Discord
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
