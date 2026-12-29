import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { categoryLabels, categoryStyles } from "@/lib/site";
import { trpc } from "@/lib/trpc";
import { API_ENABLED, STATIC_MODE } from "@/lib/staticMode";
import { findStaticAnnouncement } from "@/lib/staticAnnouncements";
import AnnouncementInteractions from "@/components/AnnouncementInteractions";
import AnnouncementImage from "@/components/AnnouncementImage";
import { ArrowLeft, CalendarDays, Star } from "lucide-react";
import { Link, useRoute } from "wouter";

export default function NewsDetail() {
  const [, params] = useRoute("/novedades/:slug");
  const announcement = trpc.announcements.bySlug.useQuery({ slug: params?.slug ?? "" }, { enabled: API_ENABLED && Boolean(params?.slug) });
  const item = STATIC_MODE ? findStaticAnnouncement(params?.slug ?? "") : announcement.data;

  return (
    <div className="min-h-screen bg-[#10180e] text-white">
      <SiteHeader />
      <main className="pt-20"><section className="container py-14 sm:py-20">
        {!STATIC_MODE && announcement.isLoading ? <div className="mx-auto h-96 max-w-3xl animate-pulse rounded-3xl bg-white/5" /> : item ? (
          <article className="mx-auto max-w-3xl">
            <Link href="/novedades" className="inline-flex items-center gap-2 text-sm font-bold text-[#ffd36b] transition hover:-translate-x-1"><ArrowLeft className="h-4 w-4" />Todas las novedades</Link>
            <div className="mt-9 rounded-[2rem] border border-white/10 bg-[#182315] p-7 sm:p-11">
              <div className="flex flex-wrap items-center gap-2"><span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide ring-1 ${categoryStyles[item.category]}`}>{categoryLabels[item.category]}</span>{item.isFeatured && <span className="inline-flex items-center gap-1 rounded-full border border-[#ffd36b]/30 bg-[#ffd36b]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#ffe0a0]"><Star className="h-3 w-3 fill-current" />Destacado</span>}</div>
              <h1 className="mt-6 font-display text-4xl leading-[1.05] sm:text-6xl">{item.title}</h1>
              <p className="mt-6 text-lg leading-8 text-white/65">{item.excerpt}</p>
              <div className="mt-7 flex items-center gap-2 border-y border-white/10 py-4 text-sm text-white/45"><CalendarDays className="h-4 w-4" />{item.publishedAt ? new Date(item.publishedAt).toLocaleDateString("es-DO", { day: "numeric", month: "long", year: "numeric" }) : "Actualización pendiente"}</div>
              <div className="prose-legado mt-8 whitespace-pre-line text-[15px] leading-8 text-white/78">{item.content}</div>
              <AnnouncementImage src={item.imageUrl} spoiler={item.imageSpoiler} alt={`Imagen de ${item.title}`} />
              <AnnouncementInteractions announcementId={item.id} title={item.title} />
            </div>
          </article>
        ) : <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-white/20 p-10 text-center"><h1 className="font-display text-3xl">No encontramos este anuncio.</h1><p className="mt-3 text-white/60">Puede que haya sido archivado o que el enlace ya no esté disponible.</p><Link href="/novedades" className="mt-6 inline-flex font-bold text-[#ffd36b]">Volver a Novedades</Link></div>}
      </section></main>
      <SiteFooter />
    </div>
  );
}
