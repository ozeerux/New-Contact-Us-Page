"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { img, specialityPhotos } from "@/lib/images";
import Chips from "./Chips";
import { Arrow, Photo, ease } from "../ui";

const catKeys = ["all", "dental", "skin", "medical"] as const;

export default function SpecialitiesDirectory({ t }: { t: Dict }) {
  const p = t.pages.specialities;
  const [f, setF] = useState(0);
  const items = t.specialities.items.map((it, i) => ({ ...it, photo: specialityPhotos[i] })).filter((it) => f === 0 || it.cat === catKeys[f]);

  return (
    <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pb-16 lg:pb-28">
      <Chips id="spec-filter" items={[p.all, p.cats.dental, p.cats.skin, p.cats.medical]} value={f} onChange={setF} />
      <motion.div layout className="mt-8 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((it, i) => (
            <motion.a
              layout
              key={it.name}
              href={href(t.lang, "/book")}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease, delay: i * 0.04 }}
              className="group flex sm:block items-center gap-4 rounded-[24px] bg-paper p-3 sm:p-3 ring-1 ring-line hover:shadow-[0_30px_60px_-34px_rgb(31_21_23/0.45)] transition-shadow"
            >
              <div className="relative w-[96px] sm:w-auto shrink-0 aspect-square sm:aspect-[4/4.4] overflow-hidden rounded-t-full rounded-b-2xl">
                <Photo src={img(it.photo, 700)} alt={it.name} className="size-full" imgClassName="group-hover:scale-[1.06] !duration-[1.2s]" />
              </div>
              <div className="flex-1 sm:px-2 sm:pt-4 sm:pb-2">
                <span className="inline-block rounded-full bg-red-soft px-2.5 py-0.5 text-[11.5px] text-red-deep">{p.cats[it.cat as "dental"]}</span>
                <h3 className="mt-2 font-display text-[22px] sm:text-[26px] leading-tight tracking-tight">{it.name}</h3>
                <p className="mt-1 text-[14px] text-ink-soft">{it.desc}</p>
                <span className="mt-3 hidden sm:inline-flex items-center gap-2 text-[14px] text-red">
                  {p.book}
                  <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </span>
              </div>
              <Arrow className="sm:hidden size-4 text-ink-soft me-2" />
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="mt-10 rounded-2xl bg-paper px-5 py-4 text-[15px] text-ink-soft ring-1 ring-line">{p.more}</p>
    </section>
  );
}
