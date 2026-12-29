import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { API_ENABLED, STATIC_MODE } from "@/lib/staticMode";
import { STATIC_ANNOUNCEMENTS } from "@/lib/staticAnnouncements";
import { Camera, ImagePlus } from "lucide-react";

const zones = ["Spawn de LegadoMC", "Mina segura", "Mina PvP", "Warp PvP"];

export default function Gallery() {
  const query = trpc.announcements.list.useQuery({ limit: 30 }, { enabled: API_ENABLED });
  const images = (STATIC_MODE ? STATIC_ANNOUNCEMENTS : query.data ?? []).filter((item) => item.imageUrl);
  return <div className="min-h-screen bg-[#10180e] text-white"><SiteHeader /><main><section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(245,165,36,.16),transparent_38%),#10180e] py-24"><div className="container"><p className="eyebrow">Galería del reino</p><h1 className="section-title mt-4 max-w-3xl">Mira los lugares y momentos que dan forma a LegadoMC.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">La galería reutiliza imágenes reales publicadas por el staff. Las zonas sin captura todavía se muestran como pendientes, sin crear imágenes falsas.</p></div></section><section className="section-dark py-24"><div className="container">{!STATIC_MODE && query.isLoading ? <div className="grid gap-5 sm:grid-cols-2">{[1, 2].map((item) => <div key={item} className="aspect-video animate-pulse rounded-3xl bg-white/5" />)}</div> : <><div className="grid gap-5 sm:grid-cols-2">{images.map((item) => <article key={item.id} className="overflow-hidden rounded-3xl border border-white/10 bg-[#182315]"><div className="aspect-video overflow-hidden"><img src={item.imageUrl!} alt={item.title} className={`h-full w-full object-cover ${item.imageSpoiler ? "scale-110 blur-xl" : ""}`} /></div><div className="p-6"><div className="flex items-center gap-2 text-[#ffd36b]"><Camera className="h-4 w-4" /><span className="text-xs font-bold uppercase tracking-[.14em]">Publicación del staff</span></div><h2 className="mt-4 font-display text-2xl">{item.title}</h2><p className="mt-3 leading-7 text-white/60">{item.excerpt}</p></div></article>)}</div><div className="mt-8 grid gap-4 sm:grid-cols-2">{zones.map((zone) => <div key={zone} className="rounded-2xl border border-dashed border-white/15 bg-white/[.025] p-5"><div className="flex items-center gap-2 text-[#9bdc7b]"><ImagePlus className="h-4 w-4" /><span className="text-xs font-bold uppercase tracking-[.14em]">Zona pendiente</span></div><h2 className="mt-3 font-display text-xl">{zone}</h2><p className="mt-2 text-sm leading-6 text-white/50">Cuando exista una captura real, aparecerá aquí.</p></div>)}</div></>}</div></section></main><SiteFooter /></div>;
}
