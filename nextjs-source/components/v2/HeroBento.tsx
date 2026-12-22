"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { introDelay } from "@/lib/intro";
import { doctorPhotos, img, photos } from "@/lib/images";
import { StoreButton } from "../StoreButtons";
import { Arrow, Counter, Photo, SplitHeading, ease } from "../ui";

export default function HeroBento({ t }: { t: Dict }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const chipY = useTransform(scrollYProgress, [0, 1], ["0%", "-120%"]);
  const d = introDelay();
  const locale = t.lang;
  const rise = (i: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay: d + 0.1 + i * 0.1 },
  });

  return (
    <section ref={ref} className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 pt-4 sm:pt-6">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-12 lg:min-h-[min(780px,calc(100svh-110px))]">
        {/* Copy column — text sits on the page, never on the photo */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex-1 flex flex-col justify-center px-2 sm:px-3 lg:px-2 py-6 lg:py-8">
            <motion.span {...rise(0)} className="self-start inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-1.5 text-[13px] text-ink-soft">
              <span className="relative flex size-1.5"><span className="absolute inset-0 animate-ping rounded-full bg-red/60" /><span className="relative size-1.5 rounded-full bg-red" /></span>
              {t.hero.eyebrow}
            </motion.span>
            <SplitHeading as="h1" text={t.v2.heroTitle} delay={d + 0.2} className="font-display mt-6 text-[clamp(42px,5.2vw,80px)] leading-[1.02]" />
            <motion.p {...rise(4)} className="mt-6 max-w-[480px] text-[16px] sm:text-[17px] leading-relaxed text-ink-soft">
              {t.hero.sub}
            </motion.p>
            <motion.div {...rise(5)} className="mt-8 flex flex-wrap gap-2.5">
              <a href={href(locale, "/book")} className="group inline-flex h-13 items-center gap-3 rounded-full bg-red ps-6 pe-2 text-[15px] font-medium text-paper hover:bg-red-deep transition-colors">
                {t.hero.primary}
                <span className="grid size-9 place-items-center rounded-full bg-paper text-red transition-transform duration-500 group-hover:-rotate-45 rtl:group-hover:rotate-45"><Arrow /></span>
              </a>
              <a href={href(locale, "/doctors")} className="inline-flex h-13 items-center rounded-full px-6 text-[15px] ring-1 ring-ink/15 hover:bg-ink hover:text-paper hover:ring-ink transition-colors">
                {t.hero.secondary}
              </a>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <motion.div {...rise(6)} className="relative overflow-hidden rounded-[26px] bg-red p-5 text-paper flex flex-col justify-between min-h-[200px]">
              <div className="pointer-events-none absolute inset-0 khatam-light opacity-[0.1]" />
              <div className="relative">
                <div className="text-[12.5px] text-paper/75">{t.app.kicker}</div>
                <div className="font-display mt-1.5 text-[clamp(20px,1.8vw,26px)] leading-[1.1]">{t.hero.cardBottom}</div>
              </div>
              <div className="relative mt-4 flex flex-col gap-1.5 items-start">
                <StoreButton kind="ios" top={t.app.ios[0]} label={t.app.ios[1]} small />
              </div>
            </motion.div>
            <motion.div {...rise(7)} className="rounded-[26px] bg-cream p-5 flex flex-col justify-between min-h-[200px]">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {doctorPhotos.slice(0, 4).map((id) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={id} src={img(id, 120)} alt="" className="size-9 rounded-full object-cover object-top ring-2 ring-cream" />
                ))}
              </div>
              <div>
                <div className="font-display text-[clamp(36px,3.2vw,48px)] leading-none"><Counter to={200} suffix="+" locale={locale} /></div>
                <div className="mt-1.5 text-[13px] text-ink-soft leading-snug">{t.v2.specialists}</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Photo column — clean image, small chips only at the edges */}
        <motion.div
          initial={{ opacity: 0, clipPath: "inset(6% 6% 6% 6% round 40px)" }}
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          transition={{ duration: 1.3, ease, delay: d + 0.15 }}
          className="relative lg:col-span-7 min-h-[440px] sm:min-h-[560px] overflow-hidden rounded-[28px] bg-cream"
        >
          <motion.div style={{ scale }} className="absolute inset-0">
            <Photo src={img(photos.heroDoctor, 1600)} alt="A dentist examining a smiling patient" className="absolute inset-0 !bg-cream" imgClassName="object-[60%_30%]" />
          </motion.div>
          <motion.div style={{ y: chipY }} className="absolute top-4 start-4 sm:top-6 sm:start-6 flex items-center gap-2.5 rounded-2xl bg-paper/90 backdrop-blur px-3.5 py-2.5 shadow-[0_14px_30px_-14px_rgb(0_0_0/0.4)]">
            <span className="grid size-8 place-items-center rounded-xl bg-red-soft text-red">
              <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M10 2l6 3v5c0 4-3 7-6 8-3-1-6-4-6-8V5z" /><path d="M7 10l2 2 4-4" /></svg>
            </span>
            <span className="text-[13px] font-medium">{t.hero.cardTop}</span>
          </motion.div>
          <div className="absolute bottom-4 end-4 sm:bottom-6 sm:end-6 grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-line shadow-[0_14px_30px_-14px_rgb(0_0_0/0.4)]">
            {t.stats.slice(0, 3).map((s) => (
              <div key={s.label} className="bg-paper/90 backdrop-blur px-3.5 sm:px-5 py-3 text-center">
                <div className="font-display text-[20px] sm:text-[24px] leading-none"><Counter to={s.value} suffix={s.suffix} locale={locale} /></div>
                <div className="mt-1 text-[11px] sm:text-[12px] text-ink-soft">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
