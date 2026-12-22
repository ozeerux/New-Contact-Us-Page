"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { Arrow, Kicker, SplitHeading, ease } from "../ui";

export default function FAQ({ t }: { t: Dict }) {
  const f = t.v2.faq;
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-[1400px] px-5 lg:px-6 py-16 sm:py-24 grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <Kicker>{f.kicker}</Kicker>
          <SplitHeading text={f.title} className="font-display mt-5 text-[clamp(34px,4.6vw,68px)] leading-[1]" />
          <div className="mt-8 rounded-[24px] bg-cream p-6">
            <div className="text-[15px] text-ink-soft">{f.more}</div>
            <a href={href(t.lang, "/contact")} className="mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-[15px] text-paper hover:bg-red transition-colors">{f.cta}<Arrow /></a>
          </div>
        </div>
      </div>
      <div className="lg:col-span-7 flex flex-col gap-2.5">
        {f.items.map((it, i) => {
          const on = open === i;
          return (
            <div key={it.q} className={`rounded-[22px] ring-1 transition-colors ${on ? "bg-ink text-paper ring-ink" : "bg-paper ring-line"}`}>
              <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-start">
                <span className="font-display text-[18px] sm:text-[21px] leading-snug">{it.q}</span>
                <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-all duration-500 ${on ? "rotate-45 bg-red" : "bg-cream"}`}>
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M8 2v12M2 8h12" /></svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-6 text-[15.5px] leading-relaxed text-paper/75 max-w-[620px]">{it.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
