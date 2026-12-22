"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { img, specialityPhotos } from "@/lib/images";
import Chips from "../pages/Chips";
import SectionHead from "./SectionHead";
import { Arrow, Photo, ease } from "../ui";

const catKeys = ["all", "dental", "skin", "medical"] as const;

export default function SpecialitiesRail({ t }: { t: Dict }) {
  const p = t.pages.specialities;
  const [f, setF] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const rtl = t.dir === "rtl";
  const items = t.specialities.items.map((it, i) => ({ ...it, photo: specialityPhotos[i] })).filter((it) => f === 0 || it.cat === catKeys[f]);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 340 * (rtl ? -1 : 1), behavior: "smooth" });

  return (
    <section id="specialities" className="py-16 sm:py-24 lg:py-28 scroll-mt-24">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-6">
        <SectionHead kicker={t.specialities.kicker} title={t.specialities.title}>
          <div className="flex items-center gap-2">
            {[-1, 1].map((d) => (
              <button key={d} onClick={() => scroll(d)} aria-label={d < 0 ? "Previous" : "Next"} className="grid size-12 place-items-center rounded-full ring-1 ring-line hover:bg-ink hover:text-paper transition-colors">
                <Arrow className={d < 0 ? "-scale-x-100 rtl:scale-x-100" : ""} />
              </button>
            ))}
          </div>
        </SectionHead>
        <Chips id="rail-filter" items={[p.all, p.cats.dental, p.cats.skin, p.cats.medical]} value={f} onChange={setF} />
      </div>
      <div ref={rail} className="no-scrollbar snap-row mt-6 flex gap-3 sm:gap-4 overflow-x-auto px-5 lg:px-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] pb-2">
        <AnimatePresence mode="popLayout">
          {items.map((it, i) => (
            <motion.a
              layout
              key={it.name}
              href={href(t.lang, "/book")}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease, delay: i * 0.04 }}
              className="group relative w-[74%] sm:w-[320px] shrink-0 aspect-[3/4] overflow-hidden rounded-[26px] bg-ink text-paper"
            >
              <Photo src={img(it.photo, 800)} alt={it.name} className="absolute inset-0 !bg-ink" imgClassName="group-hover:scale-[1.07] !duration-[1.2s]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute top-4 start-4 rounded-full bg-paper/15 px-3 py-1 text-[12px] backdrop-blur-md ring-1 ring-paper/20">{p.cats[it.cat as "dental"]}</span>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="font-display text-[26px] leading-tight">{it.name}</h3>
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                  <p className="overflow-hidden text-[14px] text-paper/75"><span className="block pt-1.5">{it.desc}</span></p>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[13.5px] text-ink transition-colors group-hover:bg-red group-hover:text-paper">
                  {p.book}
                  <Arrow className="size-3.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
