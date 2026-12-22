"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { doctorPhotos, img } from "@/lib/images";
import SectionHead from "./SectionHead";
import { Arrow, ease } from "../ui";

const ROTATE_MS = 5000;

export default function DoctorsV2({ t }: { t: Dict }) {
  const d = t.doctors;
  const list = d.items.map((x, i) => ({ ...x, photo: doctorPhotos[i % doctorPhotos.length] }));
  const n = list.length;
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { margin: "-20% 0px" });
  const rtl = t.dir === "rtl";
  const fmt = new Intl.NumberFormat(t.lang === "ar" ? "ar-SA" : "en-US", { minimumIntegerDigits: 2 });

  useEffect(() => {
    if (!auto || !inView) return;
    const id = setInterval(() => setI((k) => (k + 1) % n), ROTATE_MS);
    return () => clearInterval(id);
  }, [auto, inView, n]);

  const pick = (k: number) => { setAuto(false); setI((k + n) % n); };
  const doc = list[i];

  return (
    <section id="doctors" className="py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-6">
        <SectionHead kicker={d.kicker} title={d.title}>
          <a href={href(t.lang, "/doctors")} className="group inline-flex items-center gap-2 self-start lg:self-auto rounded-full ring-1 ring-line px-5 h-12 text-[15px] hover:bg-ink hover:text-paper transition-colors">
            {d.cta}
            <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </SectionHead>

        <div ref={box} className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-12">
          {/* Featured portrait */}
          <div className="relative lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:min-h-[620px] overflow-hidden rounded-[30px] bg-cream">
            <AnimatePresence initial={false}>
              <motion.img
                key={doc.photo}
                src={img(doc.photo, 1000)}
                alt={doc.name}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
                className="absolute inset-0 size-full object-cover object-[50%_18%]"
              />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/40 to-transparent" />
            <div className="absolute top-4 start-4 flex gap-2">
              {[-1, 1].map((step) => (
                <button key={step} onClick={() => pick(i + step)} aria-label={step < 0 ? "Previous" : "Next"} className="grid size-11 place-items-center rounded-full bg-paper/90 backdrop-blur hover:bg-paper transition-colors">
                  <Arrow className={step < 0 ? "-scale-x-100 rtl:scale-x-100" : ""} />
                </button>
              ))}
            </div>
            <span className="absolute bottom-4 end-4 rounded-full bg-paper/90 px-3 py-1 text-[11.5px] text-ink-soft backdrop-blur">{d.note.split("—")[0].trim()}</span>
          </div>

          {/* Details + selector */}
          <div className="lg:col-span-7 flex min-w-0 flex-col gap-3">
            <div className="relative flex-1 overflow-hidden rounded-[30px] bg-ink p-7 sm:p-10 text-paper min-h-[300px] flex flex-col">
              <div className="pointer-events-none absolute inset-0 khatam-light opacity-[0.06]" />
              <div className="relative flex items-center justify-between text-[14px] text-paper/60">
                <span className="font-display tabular-nums"><span className="text-paper">{fmt.format(i + 1)}</span> / {fmt.format(n)}</span>
                {auto && inView && (
                  <span className="h-[3px] w-24 overflow-hidden rounded-full bg-paper/15">
                    <motion.span key={i} initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: ROTATE_MS / 1000, ease: "linear" }} className="block h-full bg-red" />
                  </span>
                )}
              </div>
              <div className="relative mt-auto pt-10">
                <AnimatePresence mode="wait">
                  <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                    <span className="inline-block rounded-full bg-paper/10 px-3 py-1 text-[12.5px] text-paper/80 ring-1 ring-paper/15">{doc.role}</span>
                    <h3 className="font-display mt-4 text-[clamp(36px,4.4vw,68px)] leading-[1]">{doc.name}</h3>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  <a href={`${href(t.lang, "/book")}?doctor=${doc.slug}`} className="group inline-flex h-12 items-center gap-2 rounded-full bg-red px-6 text-[15px] hover:bg-paper hover:text-red transition-colors">
                    {t.pages.book.kicker}
                    <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </a>
                  <a href={href(t.lang, `/doctors/${doc.slug}`)} className="inline-flex h-12 items-center rounded-full px-6 text-[15px] ring-1 ring-paper/25 hover:bg-paper/10 transition-colors">
                    {t.lang === "ar" ? "الملف الشخصي" : "View profile"}
                  </a>
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="no-scrollbar snap-row -mx-5 px-5 lg:mx-0 lg:px-0 flex gap-2 overflow-x-auto lg:grid lg:grid-cols-7 lg:overflow-visible">
              {list.map((x, k) => (
                <button
                  key={x.name}
                  onClick={() => pick(k)}
                  aria-label={x.name}
                  aria-pressed={k === i}
                  className={`group relative w-[86px] shrink-0 lg:w-auto aspect-[3/4] overflow-hidden rounded-[18px] bg-cream transition-all duration-500 ${k === i ? "ring-2 ring-red ring-offset-2 ring-offset-page" : "opacity-60 hover:opacity-100"}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(x.photo, 260)} alt="" className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                  {k === i && <motion.span layoutId="doc-active" className="absolute inset-x-0 bottom-0 h-1 bg-red" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
