"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { doctorPhotos, img } from "@/lib/images";
import { Arrow, Kicker, Photo, SplitHeading } from "./ui";

export default function Doctors({ t }: { t: Dict }) {
  const d = t.doctors;
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const rtl = t.dir === "rtl";

  useLayoutEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, rtl ? dist : -dist]);
  const bar = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "100%"]);

  return (
    <div id="doctors" className="scroll-mt-24 bg-page">
      {/* Phones and tablets: native swipe row */}
      <div className="lg:hidden py-16 sm:py-24">
        <div className="px-5 sm:px-6">
          <Kicker>{d.kicker}</Kicker>
          <SplitHeading text={d.title} className="font-display mt-5 text-[clamp(34px,8vw,56px)] leading-[1.05] tracking-[-0.03em] font-light" />
        </div>
        <div className="no-scrollbar snap-row mt-8 flex gap-4 overflow-x-auto px-5 sm:px-6 pb-2">
          {d.items.map((doc, i) => (
            <article key={doc.name} className="w-[68%] sm:w-[40%] shrink-0"><a href={href(t.lang, `/doctors/${doc.slug}`)} className="block">
              <div className="relative aspect-[3/3.9] overflow-hidden rounded-t-full rounded-b-[22px] bg-red-soft">
                <Photo src={img(doctorPhotos[i % doctorPhotos.length], 600)} alt={doc.name} className="size-full !bg-red-soft" imgClassName="object-[50%_18%]" />
              </div>
              </a>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-[20px] leading-tight">{doc.name}</h3>
                  <p className="text-[13.5px] text-ink-soft">{doc.role}</p>
                </div>
                <a href={href(t.lang, "/book")} aria-label={doc.name} className="grid size-11 shrink-0 place-items-center rounded-full bg-red text-paper"><Arrow className="size-3.5" /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 px-5 sm:px-6 flex items-center justify-between gap-4">
          <p className="text-[12px] text-ink-soft/80">{d.note}</p>
          <a href={href(t.lang, "/doctors")} className="inline-flex shrink-0 items-center gap-2 text-[14px] border-b border-ink pb-1">{d.cta}<Arrow className="size-3.5" /></a>
        </div>
      </div>

    <section ref={section} className="relative hidden lg:block" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="mx-auto w-full max-w-[1360px] px-6 lg:px-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-[720px]">
            <Kicker>{d.kicker}</Kicker>
            <SplitHeading text={d.title} className="font-display mt-6 text-[clamp(34px,4.4vw,68px)] leading-[1.02] tracking-[-0.03em] font-light" />
          </div>
          <a href={href(t.lang, "/doctors")} className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[15px] border-b border-ink pb-1 self-start md:self-auto hover:text-red hover:border-red transition-colors">
            {d.cta}
            <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </div>

        <motion.div ref={track} style={{ x }} className="flex gap-5 ps-6 lg:ps-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] pe-6 w-max">
          {d.items.map((doc, i) => (
            <article key={doc.name} className="group w-[240px] sm:w-[280px] lg:w-[300px] shrink-0"><a href={href(t.lang, `/doctors/${doc.slug}`)} className="block">
              <div className="relative aspect-[3/3.8] max-h-[50vh] overflow-hidden rounded-t-full rounded-b-[24px] bg-red-soft">
                <Photo
                  src={img(doctorPhotos[i % doctorPhotos.length], 700)}
                  alt={doc.name}
                  className="size-full !bg-red-soft"
                  imgClassName="object-[50%_18%] [filter:grayscale(0.35)] group-hover:[filter:grayscale(0)] group-hover:scale-[1.06] !duration-[1.2s]"
                />
                <span className="absolute bottom-4 start-4 rounded-full bg-paper/90 px-3 py-1 text-[12.5px] backdrop-blur">{doc.role}</span>
              </div>
              </a>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-[22px] leading-tight tracking-tight">{doc.name}</h3>
                  <p className="text-[14px] text-ink-soft">{doc.role}</p>
                </div>
                <a href={href(t.lang, "/book")} aria-label={`${t.book}: ${doc.name}`} className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-red group-hover:border-red group-hover:text-paper">
                  <Arrow className="size-3.5" />
                </a>
              </div>
            </article>
          ))}
        </motion.div>

        <div className="mx-auto w-full max-w-[1360px] px-6 lg:px-10 mt-8">
          <div className="h-px bg-line relative overflow-hidden">
            <motion.div style={{ width: bar }} className="absolute inset-y-0 start-0 bg-red" />
          </div>
          <p className="mt-3 text-[12px] text-ink-soft/80">{d.note}</p>
        </div>
      </div>
    </section>
    </div>
  );
}
