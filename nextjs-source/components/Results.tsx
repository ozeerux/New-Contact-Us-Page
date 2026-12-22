"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { img, photos } from "@/lib/images";
import { Arrow, Kicker, Reveal, SplitHeading } from "./ui";

export default function Results({ t }: { t: Dict }) {
  const r = t.results;
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const inView = useInView(box, { once: true, margin: "-20% 0px" });
  const rtl = t.dir === "rtl";

  useEffect(() => {
    if (!inView) return;
    const c = animate(50, [50, 24, 76, 50], { duration: 2.6, ease: "easeInOut", onUpdate: setPos });
    return () => c.stop();
  }, [inView]);

  const move = (x: number) => {
    const rect = box.current!.getBoundingClientRect();
    setPos(Math.max(2, Math.min(98, ((x - rect.left) / rect.width) * 100)));
  };
  const src = img(photos.smile, 1600);

  return (
    <section id="results" className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-32 scroll-mt-24">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end mb-12">
        <div className="lg:col-span-7">
          <Kicker>{r.kicker}</Kicker>
          <SplitHeading text={r.title} className="font-display mt-6 text-[clamp(38px,5vw,76px)] leading-[1.02] tracking-[-0.03em] font-light" />
        </div>
        <Reveal className="lg:col-span-5 lg:ps-10">
          <p className="text-[17px] text-ink-soft leading-relaxed">{r.sub}</p>
          <a href={href(t.lang, "/offers")} className="group mt-6 inline-flex items-center gap-2 text-[15px] border-b border-ink pb-1 hover:text-red hover:border-red transition-colors">
            {r.cta}
            <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </Reveal>
      </div>

      <Reveal>
        <div
          ref={box}
          dir="ltr"
          className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/8] overflow-hidden rounded-[28px] select-none touch-none cursor-ew-resize bg-sand"
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e.clientX);
          }}
          onPointerMove={(e) => dragging && move(e.clientX)}
          onPointerUp={() => setDragging(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="Smile after treatment" draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="Smile before treatment" draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover [filter:sepia(0.55)_saturate(1.5)_brightness(0.92)_hue-rotate(-8deg)]" />
          </div>
          <span className="absolute top-5 left-5 rounded-full bg-ink/75 px-3.5 py-1.5 text-[13px] text-paper backdrop-blur">{r.before}</span>
          <span className="absolute top-5 right-5 rounded-full bg-paper/90 px-3.5 py-1.5 text-[13px] text-ink backdrop-blur">{r.after}</span>
          <span dir={rtl ? "rtl" : "ltr"} className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-paper/85 px-3 py-1 text-[11.5px] text-ink-soft">{r.note}</span>
          <div className="absolute inset-y-0 w-px bg-paper" style={{ left: `${pos}%` }}>
            <motion.div animate={{ scale: dragging ? 0.9 : 1 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid size-14 place-items-center rounded-full bg-paper text-red shadow-xl">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
