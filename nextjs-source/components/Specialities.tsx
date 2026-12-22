"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { img, specialityPhotos } from "@/lib/images";
import { Arrow, Kicker, SplitHeading, ease } from "./ui";

export default function Specialities({ t }: { t: Dict }) {
  const s = t.specialities;
  const list = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.6 });
  const y = useSpring(my, { stiffness: 220, damping: 26, mass: 0.6 });

  const onMove = (e: React.MouseEvent) => {
    const r = list.current!.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section id="specialities" className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-32 scroll-mt-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
        <div className="max-w-[760px]">
          <Kicker>{s.kicker}</Kicker>
          <SplitHeading text={s.title} className="font-display mt-6 text-[clamp(38px,5vw,76px)] leading-[1.02] tracking-[-0.03em] font-light" />
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden lg:inline text-[13px] text-ink-soft">{s.hint}</span>
          <a href={href(t.lang, "/specialities")} className="group inline-flex items-center gap-2 whitespace-nowrap text-[15px] border-b border-ink pb-1 hover:text-red hover:border-red transition-colors">
            {s.link}
            <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </div>
      </div>

      <div ref={list} onMouseMove={onMove} onMouseLeave={() => setHover(null)} className="relative border-t border-line">
        {/* Cursor-following preview (desktop) */}
        <motion.div style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block">
          <AnimatePresence>
            {hover !== null && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 0.6, rotate: 0 }}
                transition={{ duration: 0.45, ease }}
                className="translate-x-10 rtl:-translate-x-[calc(100%+2.5rem)] -translate-y-1/2 h-[300px] w-[240px] overflow-hidden rounded-t-full rounded-b-[20px] shadow-[0_30px_60px_-20px_rgb(31_21_23/0.5)]"
              >
                {specialityPhotos.map((id, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={id + i} src={img(id, 600)} alt="" className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-500 ${hover === i ? "opacity-100 scale-100" : "opacity-0 scale-110"}`} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {s.items.map((it, i) => (
          <motion.a
            href={href(t.lang, "/book")}
            key={it.name}
            onMouseEnter={() => setHover(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.9, ease, delay: (i % 4) * 0.05 }}
            className="group relative grid grid-cols-[auto_1fr_auto] lg:grid-cols-[80px_1.2fr_1fr_auto] items-center gap-5 lg:gap-8 border-b border-line py-6 lg:py-8 px-1"
          >
            <span className="text-[13px] tabular-nums text-ink-soft transition-colors group-hover:text-red">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex items-center gap-4 min-w-0">
              <span className="lg:hidden size-14 shrink-0 overflow-hidden rounded-t-full rounded-b-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(specialityPhotos[i], 200)} alt="" loading="lazy" className="size-full object-cover" />
              </span>
              <h3 className="font-display text-[clamp(26px,3.4vw,52px)] leading-none tracking-[-0.025em] font-light transition-[color,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:text-red lg:group-hover:translate-x-4 rtl:lg:group-hover:-translate-x-4">
                {it.name}
              </h3>
            </div>
            <p className="hidden lg:block text-[15px] text-ink-soft">{it.desc}</p>
            <span className="grid size-11 place-items-center rounded-full border border-line transition-all duration-500 group-hover:bg-red group-hover:border-red group-hover:text-paper group-hover:-rotate-45 rtl:group-hover:rotate-45">
              <Arrow />
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
