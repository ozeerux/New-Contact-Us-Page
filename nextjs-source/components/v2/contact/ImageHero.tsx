import type { Dict } from "@/lib/i18n";
import { img, photos } from "@/lib/images";
import SectionTag from "./SectionTag";

/* Photo hero for the contact page — same height as the offers banner (340px desktop, 280px tablet). */
export default function ImageHero({ t, overlap = false }: { t: Dict; overlap?: boolean }) {
  const c = t.contact2.a.c3;
  return (
    <div className="relative flex min-h-[300px] md:min-h-0 md:h-[280px] lg:h-[340px] items-end overflow-hidden rounded-[20px] bg-[#2a2a2a]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(photos.clinic, 2000)} alt="" className="absolute inset-0 size-full object-cover object-[50%_55%]" />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-black/60 via-black/20 to-transparent" />
      <div className={`relative w-full px-6 sm:px-10 lg:px-14 text-white ${overlap ? "pt-8 pb-14 lg:pb-16" : "py-8 lg:py-12"}`}>
        <SectionTag dark>{c.pill}</SectionTag>
        <h1 className="mt-3 max-w-[24ch] text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.04]">{c.heroTitle}</h1>
        <p className="mt-3 max-w-[62ch] text-balance text-[14.5px] sm:text-[16px] leading-relaxed text-white/80">{c.heroSub}</p>
      </div>
    </div>
  );
}
