"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { img, specialityPhotos } from "@/lib/images";
import { Arrow, Kicker } from "../ui";

const ease = [0.76, 0, 0.24, 1] as const;

/* One speciality per screen. The section is pinned; scrolling moves through the list. */
export default function SpecialitiesFullscreen({ t }: { t: Dict }) {
  const s = t.specialities;
  const items = s.items;
  const n = items.length;
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const fmt = new Intl.NumberFormat(t.lang === "ar" ? "ar-SA" : "en-US", { minimumIntegerDigits: 2 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(n - 1, Math.max(0, Math.floor(p * n * 0.9999)));
    if (next !== i) {
      setDir(next > i ? 1 : -1);
      setI(next);
    }
  });

  const jump = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * ((k + 0.5) / n), behavior: "smooth" });
  };

  const it = items[i];
  const cat = t.pages.specialities.cats[it.cat as "dental"];

  return (
    <section id="specialities" ref={ref} className="relative scroll-mt-0" style={{ height: `${n * 100}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="mx-auto grid h-full max-w-[1400px] grid-rows-[auto_1fr] gap-4 px-3 sm:px-5 lg:px-6 pt-20 pb-[calc(84px+env(safe-area-inset-bottom))] lg:grid-cols-12 lg:grid-rows-1 lg:gap-6 lg:pt-24 lg:pb-8">
          {/* Text */}
          <div className="lg:col-span-5 flex flex-col px-2 lg:px-0">
            <div className="flex items-center justify-between">
              <Kicker>{s.kicker}</Kicker>
              <span className="font-display text-[15px] tabular-nums text-ink-soft">
                <span className="text-ink">{fmt.format(i + 1)}</span> / {fmt.format(n)}
              </span>
            </div>

            <div className="relative mt-5 lg:mt-auto min-h-[270px] sm:min-h-[280px] lg:min-h-[320px]">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.div
                  key={i}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ y: d * 60, opacity: 0 }),
                    center: { y: 0, opacity: 1 },
                    exit: (d: number) => ({ y: d * -60, opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.7, ease }}
                  className="absolute inset-x-0 bottom-0"
                >
                  <span className="inline-block rounded-full bg-red-soft px-3 py-1 text-[12.5px] text-red-deep">{cat}</span>
                  <h3 className="font-display mt-4 text-[clamp(40px,5.6vw,92px)] leading-[0.98]">{it.name}</h3>
                  <p className="mt-4 max-w-[420px] text-[16px] sm:text-[18px] leading-relaxed text-ink-soft">{it.desc}</p>
                  <a href={href(t.lang, "/book")} className="group mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] text-paper hover:bg-red transition-colors">
                    {t.pages.specialities.book}
                    <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Index list (desktop) */}
            <ol className="mt-auto hidden lg:block border-t border-line pt-4">
              {items.map((x, k) => (
                <li key={x.name}>
                  <button onClick={() => jump(k)} className={`group flex w-full items-center gap-3 py-1.5 text-start text-[14px] transition-colors ${k === i ? "text-ink" : "text-ink-soft/70 hover:text-ink"}`}>
                    <span className={`h-px transition-all duration-500 ${k === i ? "w-8 bg-red" : "w-3 bg-line group-hover:w-5"}`} />
                    {x.name}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* Photo */}
          <div className="relative lg:col-span-7 min-h-0 overflow-hidden rounded-[28px] bg-cream">
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={i}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ clipPath: d > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)", zIndex: 2 }),
                  center: { clipPath: "inset(0% 0 0% 0)", zIndex: 2 },
                  exit: { zIndex: 1, opacity: 1, transition: { duration: 0.9 } },
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.9, ease }}
                className="absolute inset-0"
              >
                <motion.img
                  src={img(specialityPhotos[i], 1400)}
                  alt={it.name}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 size-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            {/* Dots (mobile) */}
            <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 lg:hidden">
              {items.map((x, k) => (
                <span key={x.name} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-paper" : "w-1.5 bg-paper/50"}`} />
              ))}
            </div>
            <span className="absolute top-4 end-4 hidden sm:inline-flex items-center gap-2 rounded-full bg-paper/85 px-3 py-1.5 text-[12px] text-ink-soft backdrop-blur">
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="4.5" y="1.5" width="7" height="11" rx="3.5" /><path d="M8 4v2.5" /></svg>
              {t.hero.scroll}
            </span>
          </div>
        </div>
        {/* Progress */}
        <div className="absolute bottom-0 inset-x-0 h-[3px] bg-line max-lg:hidden">
          <motion.div style={{ width: bar }} className="h-full bg-red" />
        </div>
      </div>
    </section>
  );
}
