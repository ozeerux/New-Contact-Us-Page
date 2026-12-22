"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { Arrow, Reveal, ease } from "./ui";

export default function Booking({ t }: { t: Dict }) {
  const [city, setCity] = useState(0);
  const b = t.booking;
  const fields = [
    { label: b.service, ph: b.servicePh, opts: t.specialities.items.map((s) => s.name) },
    { label: b.branch, ph: b.branchPh, opts: t.branches.cities[city].list },
    { label: b.doctor, ph: b.doctorPh, opts: t.doctors.items.map((d) => d.name) },
  ];

  return (
    <section id="book" className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 py-10 scroll-mt-24">
      <Reveal>
        <div className="rounded-[28px] bg-paper p-3 shadow-[0_30px_80px_-40px_rgb(31_21_23/0.35)] ring-1 ring-line">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 px-4 pt-4 lg:pt-3 pb-4 lg:pb-3">
            <h2 className="font-display text-[26px] tracking-tight shrink-0">{b.title}</h2>
            <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-cream p-1 self-start max-w-full">
              {b.cities.map((c, i) => (
                <button key={c} onClick={() => setCity(i)} className={`relative shrink-0 rounded-full px-4 py-2.5 text-[14px] transition-colors ${city === i ? "text-paper" : "text-ink-soft hover:text-ink"}`}>
                  {city === i && <motion.span layoutId="city-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.5, ease }} />}
                  <span className="relative">{c}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-[1fr_1fr_1fr_auto] gap-2">
            {fields.map((f) => (
              <label key={f.label} className="group rounded-2xl bg-cream px-5 py-4 cursor-pointer hover:bg-sand/70 transition-colors">
                <span className="block text-[12px] uppercase tracking-[0.08em] text-ink-soft">{f.label}</span>
                <AnimatePresence mode="wait">
                  <motion.select key={`${f.label}-${city}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} defaultValue="" className="field-select mt-1 w-full bg-transparent pe-6 text-[16px] text-ink outline-none cursor-pointer">
                    <option value="">{f.ph}</option>
                    {f.opts.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </motion.select>
                </AnimatePresence>
              </label>
            ))}
            <a href={href(t.lang, "/book")} className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-red px-8 py-5 text-[16px] font-medium text-paper">
              <span className="absolute inset-0 origin-left rtl:origin-right scale-x-0 bg-red-deep transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              <span className="relative">{b.cta}</span>
              <Arrow className="relative transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
