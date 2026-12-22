"use client";
import { motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { img, photos } from "@/lib/images";
import SectionHead from "./SectionHead";
import { Photo, ease } from "../ui";

export default function WhyBento({ t }: { t: Dict }) {
  const w = t.v2.why;
  const ar = t.lang === "ar";
  const tile = (i: number) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" },
    transition: { duration: 0.8, ease, delay: (i % 4) * 0.07 },
  });
  const Icon = ({ d }: { d: string }) => (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
  );

  return (
    <section className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 py-8 sm:py-12">
      <div className="px-2 sm:px-0"><SectionHead kicker={w.kicker} title={w.title} /></div>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 lg:auto-rows-[230px]">
        <motion.div {...tile(0)} className="col-span-2 lg:row-span-2 relative overflow-hidden rounded-[28px] bg-red p-7 sm:p-9 text-paper flex flex-col justify-between min-h-[320px]">
          <div className="pointer-events-none absolute inset-0 khatam-light opacity-[0.1]" />
          <div className="relative text-[13px] text-paper/70">{t.hero.eyebrow.split("·")[0]}</div>
          <div className="relative">
            <div className="font-display text-[clamp(96px,13vw,190px)] leading-[0.85]">{ar ? "١٩٩٠" : "1990"}</div>
            <p className="mt-4 max-w-[360px] text-[17px] text-paper/85">{w.since}</p>
          </div>
        </motion.div>
        <motion.div {...tile(1)} className="row-span-2 relative overflow-hidden rounded-[28px] min-h-[320px]">
          <Photo src={img(photos.clinic, 700)} alt="" className="absolute inset-0" />
        </motion.div>
        <motion.div {...tile(2)} className="rounded-[28px] bg-cream p-6 flex flex-col justify-between min-h-[200px]">
          <span className="grid size-11 place-items-center rounded-2xl bg-paper text-red"><Icon d="M12 3l7 3.5v5.5c0 4.5-3.2 7.8-7 9-3.8-1.2-7-4.5-7-9V6.5zM8.8 12l2.2 2.2 4.4-4.4" /></span>
          <div><div className="font-display text-[22px] leading-tight">{w.isoT}</div><p className="mt-1 text-[13.5px] text-ink-soft">{w.isoD}</p></div>
        </motion.div>
        <motion.div {...tile(3)} className="col-span-2 lg:col-span-1 rounded-[28px] bg-ink p-6 text-paper flex flex-col justify-between min-h-[200px]">
          <span className="grid size-11 place-items-center rounded-2xl bg-paper/10"><Icon d="M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></span>
          <div><div className="font-display text-[22px] leading-tight">{w.lateT}</div><p className="mt-1 text-[13.5px] text-paper/60">{w.lateD}</p></div>
        </motion.div>
        <motion.div {...tile(4)} className="col-span-2 rounded-[28px] bg-cream p-6 sm:p-7 flex items-center gap-5 min-h-[160px]">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-paper text-red"><Icon d="M4 7h16v11H4zM4 11h16M8 15h3" /></span>
          <div><div className="font-display text-[24px] leading-tight">{w.insT}</div><p className="mt-1 text-[14px] text-ink-soft">{w.insD}</p></div>
        </motion.div>
        <motion.div {...tile(5)} className="col-span-2 relative overflow-hidden rounded-[28px] min-h-[200px] text-paper">
          <Photo src={img(photos.procedure, 900)} alt="" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-ink/80 to-transparent" />
          <div className="relative h-full p-6 sm:p-7 flex flex-col justify-end max-w-[320px]">
            <div className="font-display text-[24px] leading-tight">{w.techT}</div>
            <p className="mt-1 text-[14px] text-paper/75">{w.techD}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
