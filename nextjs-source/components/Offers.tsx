"use client";
import { motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { Arrow, Kicker, SplitHeading, ease } from "./ui";

export default function Offers({ t }: { t: Dict }) {
  const o = t.offers;
  return (
    <section id="offers" className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 scroll-mt-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
        <div className="max-w-[720px]">
          <Kicker>{o.kicker}</Kicker>
          <SplitHeading text={o.title} className="font-display mt-6 text-[clamp(38px,5vw,76px)] leading-[1.02] tracking-[-0.03em] font-light" />
        </div>
        <a href={href(t.lang, "/offers")} className="group inline-flex items-center gap-2 self-start lg:self-auto whitespace-nowrap text-[15px] border-b border-ink pb-1 hover:text-red hover:border-red transition-colors">
          {o.link}
          <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </a>
      </div>

      <div className="no-scrollbar snap-row -mx-5 sm:-mx-6 lg:mx-0 px-5 sm:px-6 lg:px-0 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-0 lg:overflow-visible lg:border-t lg:border-s lg:border-line">
        {o.items.map((it, i) => (
          <motion.a
            href={href(t.lang, "/book")}
            key={it.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.9, ease, delay: i * 0.08 }}
            className="group relative isolate overflow-hidden w-[80%] sm:w-[46%] shrink-0 lg:w-auto rounded-[24px] lg:rounded-none bg-paper lg:bg-transparent ring-1 ring-line lg:ring-0 lg:border-e lg:border-b lg:border-line p-6 lg:p-8 min-h-[300px] lg:min-h-[340px] flex flex-col"
          >
            <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-red transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
            <div className="flex items-start justify-between text-[13px] text-ink-soft group-hover:text-paper/75 transition-colors">
              <span>{it.where}</span>
              <span>{it.valid}</span>
            </div>
            <div className="mt-auto">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[clamp(64px,6.5vw,96px)] leading-none tracking-[-0.04em] font-light text-red transition-colors duration-500 group-hover:text-paper">{it.big}</span>
                {it.unit && <span className="font-display text-[26px] italic text-ink-soft group-hover:text-paper/80 transition-colors">{it.unit}</span>}
              </div>
              <h3 className="mt-4 text-[19px] font-medium transition-colors duration-500 group-hover:text-paper">{it.name}</h3>
              <p className="mt-1 text-[14.5px] text-ink-soft transition-colors duration-500 group-hover:text-paper/75">{it.desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-red transition-colors group-hover:text-paper">
                {o.book}
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
