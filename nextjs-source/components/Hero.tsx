"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { img, photos } from "@/lib/images";
import { Arrow, Counter, Photo, SplitHeading, ease } from "./ui";
import { introDelay } from "@/lib/intro";

export default function Hero({ t }: { t: Dict }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const cardTopY = useTransform(scrollYProgress, [0, 1], ["0%", "-90%"]);
  const cardBotY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "22%"]), { stiffness: 120, damping: 30 });
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const locale = t.dir === "rtl" ? "ar" : "en";
  const d = introDelay();

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 khatam opacity-[0.07] [mask-image:radial-gradient(ellipse_at_75%_35%,#000_10%,transparent_60%)] rtl:[mask-image:radial-gradient(ellipse_at_25%_35%,#000_10%,transparent_60%)]" />
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pt-6 sm:pt-8 lg:pt-14 pb-10 lg:pb-14 grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <motion.div style={{ y: textY, opacity: fade }} className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: d }} className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-3.5 py-1.5 text-[13px] text-ink-soft">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-red/60" />
              <span className="relative size-1.5 rounded-full bg-red" />
            </span>
            {t.hero.eyebrow}
          </motion.div>

          <SplitHeading as="h1" text={t.hero.title} delay={d + 0.15} className="font-display mt-7 text-[clamp(44px,7.2vw,110px)] leading-[0.98] tracking-[-0.035em] font-light" />

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: d + 0.7 }} className="mt-6 max-w-[520px] text-[16px] sm:text-[17px] leading-relaxed text-ink-soft">
            {t.hero.sub}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: d + 0.85 }} className="mt-8 flex flex-wrap gap-3">
            <a href={href(t.lang, "/book")} className="group inline-flex h-13 items-center gap-3 rounded-full bg-red ps-7 pe-2 text-[15px] font-medium text-paper hover:bg-red-deep transition-colors">
              {t.hero.primary}
              <span className="grid size-9 place-items-center rounded-full bg-paper text-red transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45 rtl:group-hover:rotate-45">
                <Arrow />
              </span>
            </a>
            <a href={href(t.lang, "/doctors")} className="inline-flex h-13 items-center rounded-full border border-ink/20 px-7 text-[15px] hover:border-ink hover:bg-ink hover:text-paper transition-colors duration-300">
              {t.hero.secondary}
            </a>
          </motion.div>
        </motion.div>

        {/* Arch photo */}
        <div className="lg:col-span-5 relative h-[440px] sm:h-[580px] lg:h-[660px]">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0 round 999px 999px 28px 28px)" }}
            animate={{ clipPath: "inset(0% 0 0 0 round 999px 999px 28px 28px)" }}
            transition={{ duration: 1.5, ease, delay: d + 0.2 }}
            style={{ y: archY }}
            className="absolute inset-x-4 sm:inset-x-14 lg:inset-x-6 top-0 bottom-10 overflow-hidden rounded-t-full rounded-b-[28px] bg-red-soft"
          >
            <motion.div style={{ scale: photoScale }} className="absolute inset-0">
              <Photo src={img(photos.heroDoctor, 1100)} alt="A dentist examining a smiling patient" className="size-full !bg-red-soft" imgClassName="object-[58%_30%]" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-red-deep/55 via-transparent to-transparent" />
            <svg viewBox="0 0 400 600" className="absolute inset-0 size-full mix-blend-overlay" preserveAspectRatio="none" aria-hidden>
              {[...Array(9)].map((_, i) => (
                <line key={i} x1={40 + i * 40} y1="0" x2={40 + i * 40} y2="600" stroke="#fffdfb" strokeOpacity=".18" />
              ))}
            </svg>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: d + 1.1 }} style={{ y: cardTopY }} className="absolute end-0 top-[16%] w-[200px] sm:w-[236px] rounded-2xl bg-paper/90 backdrop-blur p-3 sm:p-4 shadow-[0_20px_50px_-20px_rgb(31_21_23/0.35)]">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-red-soft text-red">
                <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M10 2l6 3v5c0 4-3 7-6 8-3-1-6-4-6-8V5z" /><path d="M7 10l2 2 4-4" /></svg>
              </span>
              <div>
                <div className="text-[14px] font-medium">{t.hero.cardTop}</div>
                <div className="text-[12px] text-ink-soft leading-snug">{t.hero.cardTopSub}</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: d + 1.25 }} style={{ y: cardBotY }} className="absolute start-0 bottom-0 w-[230px] sm:w-[264px] rounded-2xl bg-ink text-paper p-4 sm:p-5 shadow-[0_20px_50px_-20px_rgb(31_21_23/0.5)]">
            <div className="flex items-center justify-between">
              <div className="text-[15px] font-medium">{t.hero.cardBottom}</div>
              <span className="grid size-8 place-items-center rounded-full bg-red"><Arrow className="size-3.5" /></span>
            </div>
            <div className="mt-1 text-[12.5px] text-paper/60">{t.hero.cardBottomSub}</div>
            <div className="mt-4 flex gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span key={i} initial={{ scaleY: 0.3 }} animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.15 }} className="h-5 flex-1 origin-bottom rounded-sm bg-paper/15 first:bg-red" />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-line">
          {t.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: i * 0.08 }}
              className={`py-6 sm:py-8 lg:py-10 ${i % 2 === 1 ? "ps-6 lg:ps-8 border-s border-line" : "lg:ps-8"} ${i === 0 ? "lg:!ps-0" : ""} ${i >= 2 ? "border-t lg:border-t-0 border-line" : ""} ${i === 2 ? "lg:border-s" : ""}`}
            >
              <div className="font-display text-[clamp(40px,5vw,72px)] leading-none tracking-tight font-light">
                <Counter to={s.value} suffix={s.suffix} locale={locale} />
              </div>
              <div className="mt-3 text-[14px] text-ink-soft">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
