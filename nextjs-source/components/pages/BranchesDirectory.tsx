"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { cityPhotos, img } from "@/lib/images";
import Chips from "./Chips";
import { Arrow, ease } from "../ui";

export default function BranchesDirectory({ t }: { t: Dict }) {
  const p = t.pages.branches;
  const [c, setC] = useState(0);
  const city = t.branches.cities[c];
  const enCity = ["Riyadh", "Madinah", "Dammam"][c];

  return (
    <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pb-16 lg:pb-28">
      <Chips id="city-filter" items={t.branches.cities.map((x) => x.name)} value={c} onChange={setC} />
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 relative h-[220px] sm:h-[300px] lg:h-[460px] overflow-hidden rounded-[24px] lg:rounded-t-full lg:rounded-b-[24px] bg-sand">
            <AnimatePresence mode="popLayout">
              <motion.img key={c} src={img(cityPhotos[c], 900)} alt="" initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15 }} animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }} className="absolute inset-0 size-full object-cover" />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6 text-paper">
              <div className="font-display text-[36px] leading-none">{city.name}</div>
              <div className="mt-2 text-[13px] text-paper/80">{city.note}</div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.ul key={c} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }} className="grid gap-3 sm:grid-cols-2">
              {city.list.map((b, i) => (
                <motion.li key={b} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.5, ease }} className="rounded-[22px] bg-paper p-5 ring-1 ring-line">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-[22px] leading-tight">{b}</h3>
                      <p className="mt-1 text-[13px] text-ink-soft">{city.name}</p>
                    </div>
                    <span className="mt-1 inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-[#e7f5ec] px-2.5 py-1 text-[11.5px] text-[#1d7a46]">
                      <span className="size-1.5 rounded-full bg-[#1d9a55]" />
                      {p.hours.split("·")[0].trim()}
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] text-ink-soft">{p.hours}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-[13px]">
                    <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Farabi Clinics ${b} ${enCity}`)}`} className="flex h-10 items-center justify-center rounded-xl ring-1 ring-line hover:bg-cream">{p.directions}</a>
                    <a href="tel:0112027500" className="flex h-10 items-center justify-center rounded-xl ring-1 ring-line hover:bg-cream">{p.call}</a>
                    <a href={href(t.lang, "/book")} className="flex h-10 items-center justify-center gap-1 rounded-xl bg-red text-paper hover:bg-red-deep">{p.book}<Arrow className="size-3" /></a>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
          <p className="mt-6 text-[13px] text-ink-soft">{p.note}</p>
        </div>
      </div>
    </section>
  );
}
