"use client";
import { useEffect, useRef, useState } from "react";

/* The offers banner from farabiclinics.com: one full-width slide at a time, like the live site,
   but shorter. Height: 340px desktop · 280px tablet · 16:9 on phones. */
const SLIDES = [
  "service_68dd20e427c6d", "service_6b15988ee03e6", "service_6b159870ca861",
  "service_6b159877681eb", "service_6b15987d4fa93", "service_6b159894847e2",
  "service_6b15989a15ea6", "service_6b1598a020b3c", "service_6b1598a58594d",
].map((id) => `https://cdn.farabiclinics.com/services/${id}.jpg`);

export default function LiveBanner({ rtl }: { rtl: boolean }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = SLIDES.length;
  const go = (k: number) => setI(((k % n) + n) % n);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(i + 1), 5000);
    return () => clearTimeout(id);
  }, [i, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  const Btn = ({ d }: { d: -1 | 1 }) => (
    <button type="button" aria-label={d === 1 ? "Next" : "Previous"} onClick={() => go(i + d)}
      className={`absolute top-1/2 -translate-y-1/2 ${d === -1 ? "start-3 sm:start-5" : "end-3 sm:end-5"} z-10 hidden sm:grid size-11 place-items-center rounded-full bg-[#c21c22] text-white shadow-[0_4px_14px_rgb(0_0_0/0.25)] ring-1 ring-white/20 hover:scale-105 hover:bg-[#a8171c] transition-all`}>
      <svg viewBox="0 0 16 16" className={`size-4 ${(d === 1) !== rtl ? "" : "rotate-180"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3l5 5-5 5" /></svg>
    </button>
  );

  return (
    <div
      className="relative overflow-hidden rounded-[20px] bg-[#a8171c] aspect-video md:aspect-auto md:h-[280px] lg:h-[340px]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => {
        if (startX.current == null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 40) go(i + ((dx < 0) !== rtl ? 1 : -1));
        startX.current = null; setPaused(false);
      }}
      aria-roledescription="carousel"
    >
      {SLIDES.map((src, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="" loading={k < 2 ? "eager" : "lazy"} aria-hidden={k !== i}
          className={`absolute inset-0 size-full object-cover object-[50%_42%] transition-[opacity,transform] duration-[900ms] ease-out ${k === i ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]"}`} />
      ))}
      <Btn d={-1} />
      <Btn d={1} />
      <div className="absolute bottom-3 inset-x-0 z-10 flex items-center justify-center gap-2">
        {SLIDES.map((_, k) => (
          <button key={k} type="button" aria-label={`Slide ${k + 1}`} onClick={() => go(k)}
            className={`rounded-full bg-white transition-all duration-300 ${k === i ? "size-2.5 opacity-100" : Math.abs(k - i) === 1 ? "size-2 opacity-60" : "size-1.5 opacity-40"}`} />
        ))}
      </div>
    </div>
  );
}
