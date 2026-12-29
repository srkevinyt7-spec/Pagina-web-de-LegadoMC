import { Eye, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

export default function AnnouncementImage({ src, spoiler, alt }: { src?: string | null; spoiler: boolean; alt: string }) {
  const [revealed, setRevealed] = useState(!spoiler);
  if (!src) return null;
  if (!spoiler || revealed) return <img src={src} alt={alt} className="mt-8 w-full rounded-2xl border border-white/10 object-cover object-top" />;
  return <button type="button" onClick={() => setRevealed(true)} className="group relative mt-8 block w-full overflow-hidden rounded-2xl border border-white/15 bg-[#152011] text-left" aria-label="Mostrar imagen marcada como spoiler"><img src={src} alt="Imagen oculta como spoiler" className="h-64 w-full scale-110 object-cover object-top blur-xl transition duration-300 group-hover:scale-105 sm:h-96" /><span className="absolute inset-0 grid place-items-center bg-[#171106]/35"><span className="flex items-center gap-2 rounded-xl border border-white/20 bg-[#172015]/90 px-4 py-3 text-sm font-extrabold text-white shadow-xl"><Eye className="h-4 w-4 text-[#ffd36b]" />Imagen spoiler · Toca para ver</span></span></button>;
}
