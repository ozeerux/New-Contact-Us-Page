"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { doctorPhotos, img } from "@/lib/images";
import Chips from "./Chips";
import { Arrow, Photo, ease } from "../ui";

export default function DoctorsDirectory({ t }: { t: Dict }) {
  const p = t.pages.doctors;
  const roles = useMemo(() => Array.from(new Set(t.doctors.items.map((d) => d.role))), [t]);
  const [f, setF] = useState(0);
  const [q, setQ] = useState("");
  const list = t.doctors.items
    .map((d, i) => ({ ...d, photo: doctorPhotos[i % doctorPhotos.length] }))
    .filter((d) => (f === 0 || d.role === roles[f - 1]) && d.name.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pb-16 lg:pb-28">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <label className="flex h-12 items-center gap-3 rounded-full bg-paper px-5 ring-1 ring-line focus-within:ring-ink transition-shadow lg:w-[340px] shrink-0">
          <svg viewBox="0 0 20 20" className="size-4 text-ink-soft" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><circle cx="9" cy="9" r="6" /><path d="M14 14l4 4" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={p.search} className="w-full bg-transparent text-[16px] outline-none placeholder:text-ink-soft/70" />
        </label>
        <Chips id="doc-filter" items={[p.all, ...roles]} value={f} onChange={setF} />
      </div>

      <motion.div layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((d, i) => (
            <motion.article layout key={d.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, ease, delay: i * 0.04 }} className="group">
              <a href={href(t.lang, `/doctors/${d.slug}`)} className="block">
                <div className="relative aspect-[3/3.9] overflow-hidden rounded-t-full rounded-b-[22px] bg-red-soft">
                  <Photo src={img(d.photo, 700)} alt={d.name} className="size-full !bg-red-soft" imgClassName="object-[50%_18%] group-hover:scale-[1.05] !duration-[1.2s]" />
                </div>
                <h3 className="mt-3 font-display text-[19px] sm:text-[22px] leading-tight group-hover:text-red transition-colors">{d.name}</h3>
                <p className="text-[13px] sm:text-[14px] text-ink-soft">{d.role}</p>
              </a>
              <a href={`${href(t.lang, "/book")}?doctor=${d.slug}`} className="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[13.5px] text-paper hover:bg-red transition-colors">
                {p.book}
                <Arrow className="size-3.5" />
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="mt-10 rounded-2xl bg-paper py-14 text-center text-[15px] text-ink-soft ring-1 ring-line">{p.empty}</p>}
      <p className="mt-10 text-[12px] text-ink-soft/80">{t.doctors.note}</p>
    </section>
  );
}
