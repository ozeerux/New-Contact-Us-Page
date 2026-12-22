"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { doctorPhotos, img, photos } from "@/lib/images";
import { StoreButton } from "./StoreButtons";
import { Kicker, Reveal, SplitHeading } from "./ui";

export default function AppCta({ t }: { t: Dict }) {
  const a = t.app;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], ["30%", "-15%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [8, -4]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.94, 1]);

  return (
    <section ref={ref} className="px-3 lg:px-6 py-10">
      <motion.div style={{ scale }} className="relative overflow-hidden rounded-[36px] bg-red text-paper">
        <div className="pointer-events-none absolute inset-0 khatam-light opacity-[0.08]" />
        <svg viewBox="0 0 800 800" className="absolute -bottom-1/3 -end-40 w-[900px] opacity-[0.12]" aria-hidden>
          {[...Array(8)].map((_, i) => (
            <circle key={i} cx="400" cy="400" r={60 + i * 48} fill="none" stroke="#fffdfb" />
          ))}
        </svg>
        <div className="relative mx-auto max-w-[1360px] px-6 sm:px-8 lg:px-14 grid lg:grid-cols-12 gap-4 lg:gap-10 items-center lg:min-h-[620px]">
          <div className="lg:col-span-7 pt-14 lg:py-24">
            <Kicker light>{a.kicker}</Kicker>
            <SplitHeading text={a.title} className="font-display mt-6 text-[clamp(40px,5.4vw,84px)] leading-[1] tracking-[-0.03em] font-light" />
            <Reveal>
              <p className="mt-6 max-w-[460px] text-[17px] text-paper/75 leading-relaxed">{a.sub}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <StoreButton kind="ios" top={a.ios[0]} label={a.ios[1]} />
                <StoreButton kind="play" top={a.play[0]} label={a.play[1]} />
                <a href="https://wa.me/966112027500" className="inline-flex h-[52px] items-center rounded-xl border border-paper/40 px-5 text-[15px] hover:bg-paper hover:text-red transition-colors">
                  {a.whatsapp}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 relative h-[420px] sm:h-[480px] lg:h-full overflow-hidden lg:overflow-visible">
            <motion.div style={{ y: phoneY, rotate }} className="absolute left-1/2 top-0 lg:top-16 -translate-x-1/2 w-[280px] h-[570px] rounded-[44px] bg-ink p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
              <div className="size-full rounded-[34px] bg-cream text-ink overflow-hidden">
                <div className="relative h-[170px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(photos.consult, 500)} alt="" className="absolute inset-0 size-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/10 to-transparent" />
                  <div className="absolute top-2 left-1/2 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
                </div>
                <div className="px-5 -mt-6 relative">
                  <div className="text-[12px] text-ink-soft">{t.booking.title}</div>
                  <div className="font-display text-[24px] leading-tight mt-0.5">{t.specialities.items[2].name}</div>
                  <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-paper p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(doctorPhotos[0], 120)} alt="" className="size-9 rounded-lg object-cover object-top" />
                    <div className="text-[12px] leading-tight">
                      <div className="font-medium">{t.doctors.items[0].name}</div>
                      <div className="text-ink-soft">{t.doctors.items[0].role}</div>
                    </div>
                  </div>
                  <div className="mt-3 text-[11px] text-ink-soft">{a.slots}</div>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5" dir="ltr">
                    {["10:30", "13:00", "16:30", "17:15", "19:00", "21:30"].map((h, i) => (
                      <div key={h} className={`rounded-lg py-2 text-center text-[12px] ${i === 2 ? "bg-ink text-paper" : "bg-paper"}`}>{h}</div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-2xl bg-red py-3 text-center text-[14px] text-paper">{t.book} · −5%</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
