import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { API_ENABLED, STATIC_MODE } from "@/lib/staticMode";
import { Heart, Loader2, LogIn, MessageCircle, Send, Share2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function AnnouncementInteractions({ announcementId, title }: { announcementId: number; title: string }) {
  const utils = trpc.useUtils();
  const account = trpc.auth.me.useQuery(undefined, { enabled: API_ENABLED });
  const interaction = trpc.announcements.interaction.get.useQuery({ announcementId }, { enabled: API_ENABLED });
  const [body, setBody] = useState("");
  const toggleLike = trpc.announcements.interaction.toggleLike.useMutation({ onSuccess: () => utils.announcements.interaction.get.invalidate({ announcementId }), onError: (error) => toast.error(error.message) });
  const comment = trpc.announcements.interaction.comment.useMutation({ onSuccess: () => { setBody(""); utils.announcements.interaction.get.invalidate({ announcementId }); toast.success("Tu comentario se publicó."); }, onError: (error) => toast.error(error.message) });
  const isLocalAccount = account.data?.authProvider === "local";

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, text: `Mira esta novedad de LegadoMC: ${title}`, url });
      else { await navigator.clipboard.writeText(url); toast.success("Enlace copiado para compartir."); }
    } catch (error) { if ((error as Error).name !== "AbortError") toast.error("No se pudo compartir el enlace."); }
  };
  const submit = (event: FormEvent) => { event.preventDefault(); if (!body.trim()) return; comment.mutate({ announcementId, body }); };
  const comments = interaction.data?.comments ?? [];
  if (STATIC_MODE) return <section className="mt-7 border-t border-white/10 pt-6"><div className="flex flex-wrap gap-3"><Button onClick={share} variant="outline" className="border-white/15 bg-white/[.03] text-white hover:bg-white/10"><Share2 className="h-4 w-4" />Compartir</Button></div><p className="mt-5 rounded-2xl border border-dashed border-white/15 bg-white/[.025] p-5 text-sm leading-6 text-white/55">Los Me gusta y los comentarios necesitan la versión completa del sitio, que se publicará con servidor propio. Por ahora puedes compartir esta novedad con quien quieras.</p></section>;

  return <section className="mt-7 border-t border-white/10 pt-6"><div className="flex flex-wrap gap-3"><Button onClick={() => isLocalAccount ? toggleLike.mutate({ announcementId }) : toast.info("Inicia sesión con una cuenta de LegadoMC para dar Me gusta.")} disabled={toggleLike.isPending} variant="outline" className={`border-white/15 bg-white/[.03] text-white hover:bg-white/10 ${interaction.data?.likedByViewer ? "border-[#f37a8c]/40 bg-[#f37a8c]/10 text-[#ffd5dc]" : ""}`}><Heart className={`h-4 w-4 ${interaction.data?.likedByViewer ? "fill-current" : ""}`} />{interaction.data?.likeCount ?? 0} Me gusta</Button><Button onClick={share} variant="outline" className="border-white/15 bg-white/[.03] text-white hover:bg-white/10"><Share2 className="h-4 w-4" />Compartir</Button></div><div className="mt-9"><div className="flex items-center gap-2"><MessageCircle className="h-5 w-5 text-[#ffd36b]" /><h2 className="font-display text-2xl">Comentarios <span className="text-white/45">({comments.length})</span></h2></div>{isLocalAccount ? <form onSubmit={submit} className="mt-5 rounded-2xl border border-white/10 bg-black/10 p-4"><Textarea value={body} onChange={(event) => setBody(event.target.value.slice(0, 600))} placeholder="Comparte tu opinión con respeto…" className="min-h-24 border-white/10 bg-white/[.04] text-white placeholder:text-white/35" /><div className="mt-3 flex items-center justify-between gap-3"><p className="text-xs text-white/40">{body.length}/600 · Los comentarios se pueden moderar.</p><Button type="submit" disabled={!body.trim() || comment.isPending} className="bg-[#70b653] font-extrabold text-[#10200e] hover:bg-[#8ccc67]">{comment.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Publicar</Button></div></form> : <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-dashed border-white/15 bg-white/[.025] p-5 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-lg text-sm leading-6 text-white/60">Crea o inicia sesión con una cuenta de LegadoMC para dar Me gusta y comentar. Las publicaciones siempre se pueden leer sin cuenta.</p><Link href="/cuenta" className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#ffd36b] px-4 py-3 text-sm font-extrabold text-[#17200e]"><LogIn className="h-4 w-4" />Entrar</Link></div>}<div className="mt-6 space-y-3">{interaction.isLoading ? <div className="h-20 animate-pulse rounded-2xl bg-white/5" /> : comments.length ? comments.map(item => <article key={item.id} className="flex gap-3 rounded-2xl border border-white/8 bg-white/[.025] p-4"><span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#ffd36b]/15 font-display text-[#ffd36b]">{item.avatarUrl ? <img src={item.avatarUrl} alt="" className="h-full w-full object-cover" /> : item.username.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><p className="font-bold text-white">{item.username}</p><span className="rounded-full bg-white/7 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white/45">{item.staffRole}</span><span className="text-xs text-white/35">{new Date(item.createdAt).toLocaleDateString("es-DO", { day: "numeric", month: "short" })}</span></div><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-white/68">{item.body}</p></div></article>) : <p className="rounded-2xl border border-dashed border-white/12 px-5 py-7 text-center text-sm text-white/45">Todavía no hay comentarios. Sé la primera persona en participar.</p>}</div></div></section>;
}
