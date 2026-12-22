"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { img, photos } from "@/lib/images";
import SectionHead from "./SectionHead";
import { Arrow, Photo } from "../ui";

const offerPhotos = [photos.exam, photos.model, photos.consult, photos.skin];
const tones = ["bg-paper", "bg-cream", "bg-ink text-paper", "bg-red text-paper"];

function Card({ o, i, n, p, t }: { o: Dict["offers"]["items"][number]; i: number; n: number; p: MotionValue<number>; t: Dict }) {
  const scale = useTransform(p, [i / n, 1], [1, 1 - (n - i) * 0.035]);
  const dark = i >= 2;
  return (
    <div className="sticky" style={{ top: `calc(96px + ${i * 22}px)` }}>
      <motion.a style={{ scale }} href={href(t.lang, "/book")} className={`group grid overflow-hidden rounded-[30px] ring-1 ring-line origin-top md:grid-cols-[1.05fr_1fr] min-h-[420px] ${tones[i]}`}>
        <div className="p-7 sm:p-10 flex flex-col">
          <div className={`flex justify-between text-[13px] ${dark ? "text-paper/65" : "text-ink-soft"}`}>
            <span>{o.where}</span>
            <span>{o.valid}</span>
          </div>
          <div className="mt-auto pt-10">
            <div className="flex items-baseline gap-3">
              <span className={`font-display text-[clamp(80px,10vw,150px)] leading-[0.85] ${dark ? "" : "text-red"}`}>{o.big}</span>
              {o.unit && <span className={`font-display text-[28px] ${dark ? "text-paper/70" : "text-ink-soft"}`}>{o.unit}</span>}
            </div>
            <h3 className="font-display mt-5 text-[28px] leading-tight">{o.name}</h3>
            <p className={`mt-1 text-[15px] ${dark ? "text-paper/70" : "text-ink-soft"}`}>{o.desc}</p>
            <span className={`mt-7 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] transition-colors ${i === 3 ? "bg-paper text-red" : dark ? "bg-red" : "bg-ink text-paper group-hover:bg-red"}`}>
              {t.offers.book}
              <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </span>
          </div>
        </div>
        <div className="relative min-h-[240px] m-3 md:ms-0 overflow-hidden rounded-[22px]">
          <Photo src={img(offerPhotos[i], 900)} alt={o.name} className="absolute inset-0" imgClassName="group-hover:scale-[1.05] !duration-[1.2s]" />
        </div>
      </motion.a>
    </div>
  );
}

export default function OffersStack({ t }: { t: Dict }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const items = t.offers.items;
  return (
    <section id="offers" className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 py-16 sm:py-24 scroll-mt-24">
      <div className="px-2 sm:px-0">
        <SectionHead kicker={t.offers.kicker} title={t.offers.title}>
          <a href={href(t.lang, "/offers")} className="group inline-flex items-center gap-2 self-start lg:self-auto rounded-full ring-1 ring-line px-5 h-12 text-[15px] hover:bg-ink hover:text-paper transition-colors">
            {t.offers.link}
            <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </SectionHead>
      </div>
      <div ref={ref} className="flex flex-col gap-6">
        {items.map((o, i) => (
          <Card key={o.name} o={o} i={i} n={items.length} p={scrollYProgress} t={t} />
        ))}
      </div>
    </section>
  );
}
