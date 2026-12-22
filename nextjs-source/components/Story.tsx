"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { img, photos } from "@/lib/images";
import { Kicker, Photo, Reveal } from "./ui";

const pillPhotos = [photos.waiting, photos.team, photos.consult];

type Token = { kind: "word"; text: string; em: boolean } | { kind: "img"; idx: number };

function tokenize(text: string): Token[] {
  const out: Token[] = [];
  text.split(/(\*[^*]+\*|\[img:\d\])/g).forEach((chunk) => {
    if (!chunk) return;
    const m = chunk.match(/^\[img:(\d)\]$/);
    if (m) return out.push({ kind: "img", idx: Number(m[1]) });
    const em = chunk.startsWith("*");
    (em ? chunk.slice(1, -1) : chunk).split(" ").filter(Boolean).forEach((w) => out.push({ kind: "word", text: w, em }));
  });
  return out;
}

function Tok({ tk, i, n, p }: { tk: Token; i: number; n: number; p: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(p, [start, start + 1.5 / n], [0.14, 1]);
  const scale = useTransform(p, [start, start + 2 / n], [0.4, 1]);
  const width = useTransform(p, [start, start + 2 / n], ["0em", "2.1em"]);
  if (tk.kind === "img")
    return (
      <motion.span style={{ width, opacity }} className="pill-img">
        <motion.span style={{ scale }} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(pillPhotos[tk.idx % pillPhotos.length], 400)} alt="" loading="lazy" className="size-full object-cover" />
        </motion.span>
      </motion.span>
    );
  return (
    <motion.span style={{ opacity }} className={tk.em ? "text-red [html[lang=en]_&]:italic" : ""}>
      {tk.text}{" "}
    </motion.span>
  );
}

export default function Story({ t }: { t: Dict }) {
  const s = t.story;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const tokens = tokenize(s.text);

  const strip = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: strip, offset: ["start end", "end start"] });
  const photoY = useTransform(sp, [0, 1], ["-12%", "12%"]);

  return (
    <section id="about" className="bg-page py-16 sm:py-24 lg:py-36 scroll-mt-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div className="flex justify-center"><Kicker>{s.kicker}</Kicker></div>
        <div ref={ref} className="mt-10">
          <p className="font-display mx-auto text-center text-[clamp(32px,5vw,78px)] leading-[1.14] tracking-[-0.025em] font-light max-w-[1220px]">
            {tokens.map((tk, i) => (
              <Tok key={i} tk={tk} i={i} n={tokens.length} p={scrollYProgress} />
            ))}
          </p>
        </div>

        <div ref={strip} className="mt-20 lg:mt-28 grid gap-4 md:grid-cols-[1fr_1.1fr_1fr]">
          <Reveal>
            <div className="relative h-full min-h-[260px] sm:min-h-[320px] overflow-hidden rounded-[28px] bg-cream p-7 sm:p-8 lg:p-10 flex flex-col justify-end">
              <svg viewBox="0 0 200 200" className="absolute -top-10 -end-10 size-[220px] text-red-soft" aria-hidden>
                <path d="M20 200V100a80 80 0 01160 0v100" fill="none" stroke="currentColor" />
                <path d="M45 200V105a55 55 0 01110 0v95" fill="none" stroke="currentColor" />
                <path d="M70 200v-90a30 30 0 0160 0v90" fill="currentColor" />
              </svg>
              <h3 className="relative font-display text-[30px] tracking-tight">{s.mission}</h3>
              <p className="relative mt-3 text-[16px] leading-relaxed text-ink-soft">{s.missionText}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative h-[380px] md:h-full md:min-h-[460px] overflow-hidden rounded-t-full rounded-b-[28px]">
              <motion.div style={{ y: photoY }} className="absolute -inset-y-[12%] inset-x-0">
                <Photo src={img(photos.clinic, 1000)} alt="Farabi treatment room" className="size-full" />
              </motion.div>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="relative h-full min-h-[260px] sm:min-h-[320px] overflow-hidden rounded-[28px] bg-ink text-paper p-7 sm:p-8 lg:p-10 flex flex-col justify-end">
              <svg viewBox="0 0 200 200" className="absolute -top-10 -end-10 size-[220px] text-red" aria-hidden>
                <path d="M20 200V100a80 80 0 01160 0v100" fill="none" stroke="currentColor" />
                <path d="M45 200V105a55 55 0 01110 0v95" fill="none" stroke="currentColor" />
                <path d="M70 200v-90a30 30 0 0160 0v90" fill="currentColor" />
              </svg>
              <h3 className="relative font-display text-[30px] tracking-tight">{s.vision}</h3>
              <p className="relative mt-3 text-[16px] leading-relaxed text-paper/70">{s.visionText}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
