"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { cityPhotos, img } from "@/lib/images";
import { Arrow, Kicker, Reveal, SplitHeading, ease } from "./ui";

export default function Branches({ t }: { t: Dict }) {
  const b = t.branches;
  const [open, setOpen] = useState(0);

  return (
    <section id="branches" className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-36 scroll-mt-24">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Kicker>{b.kicker}</Kicker>
            <SplitHeading text={b.title} className="font-display mt-6 text-[clamp(38px,4.6vw,72px)] leading-[1.02] tracking-[-0.03em] font-light" />
            <Reveal>
              <p className="mt-6 max-w-[400px] text-[17px] text-ink-soft leading-relaxed">{b.sub}</p>
            </Reveal>
            <div className="relative mt-10 hidden lg:block h-[300px] w-[260px] overflow-hidden rounded-t-full rounded-b-[24px] bg-sand">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={open}
                  src={img(cityPhotos[open % cityPhotos.length], 700)}
                  alt=""
                  initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.2 }}
                  animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                  className="absolute inset-0 size-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 border-t border-line">
          {b.cities.map((c, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={c.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-5% 0px" }} transition={{ duration: 0.9, ease, delay: i * 0.08 }} className="border-b border-line">
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="group relative isolate flex w-full items-center justify-between gap-6 py-6 sm:py-8 lg:py-10 px-2 text-start">
                  <span className={`absolute inset-0 -z-10 origin-left rtl:origin-right rounded-2xl bg-red transition-transform duration-700 ease-[var(--ease-out-expo)] ${isOpen ? "scale-x-0" : "scale-x-0 group-hover:scale-x-100"}`} />
                  <div className="flex items-baseline gap-6 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4 rtl:group-hover:-translate-x-4">
                    <span className={`text-[13px] tabular-nums ${isOpen ? "text-red" : "text-ink-soft group-hover:text-paper/70"}`}>0{i + 1}</span>
                    <span className={`font-display text-[clamp(38px,5vw,76px)] leading-none tracking-[-0.03em] font-light transition-colors ${isOpen ? "text-red" : "group-hover:text-paper"}`}>{c.name}</span>
                  </div>
                  <div className="flex items-center gap-5">
                    <span className={`hidden sm:block text-[14px] transition-colors ${isOpen ? "text-ink-soft" : "text-ink-soft group-hover:text-paper/80"}`}>{c.note}</span>
                    <span className={`grid size-12 place-items-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-red bg-red text-paper" : "border-line group-hover:border-paper group-hover:bg-paper group-hover:text-red"}`}>
                      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M8 2v12M2 8h12" /></svg>
                    </span>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease }} className="overflow-hidden">
                      <div className="flex flex-wrap gap-2 px-2 pb-9">
                        {c.list.map((name, j) => (
                          <motion.a key={name} href={href(t.lang, "/book")} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + j * 0.04, duration: 0.5, ease }} className="group/chip inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-[14px] ring-1 ring-line hover:bg-ink hover:text-paper hover:ring-ink transition-colors">
                            <span className="size-1.5 rounded-full bg-red" />
                            {name}
                            <Arrow className="size-3 opacity-0 -ms-1 w-0 transition-all group-hover/chip:opacity-100 group-hover/chip:w-3 group-hover/chip:ms-0" />
                          </motion.a>
                        ))}
                        <span className="inline-flex items-center px-3 text-[14px] text-ink-soft italic font-display">{b.more}…</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
