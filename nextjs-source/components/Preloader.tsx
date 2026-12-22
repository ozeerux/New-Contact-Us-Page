"use client";
import { useEffect, useState } from "react";
import { INTRO_SECONDS } from "@/lib/intro";

/* Visuals run on CSS keyframes (see globals.css) so they start with the first
   paint, before any JavaScript. JS only drives the counter and the exit. */
export default function Preloader({ locale }: { locale: string }) {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const [n, setN] = useState(0);
  const ar = locale === "ar";

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) {
      setPhase("done");
      return;
    }
    try { sessionStorage.setItem("farabi-intro", "1"); } catch {}
    root.style.overflow = "hidden";
    const start = performance.now();
    const total = (INTRO_SECONDS - 0.5) * 1000;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t1 = setTimeout(() => setN(100), total + 50);
    const t2 = setTimeout(() => { setPhase("out"); root.style.overflow = ""; }, INTRO_SECONDS * 1000 - 150);
    const t3 = setTimeout(() => setPhase("done"), INTRO_SECONDS * 1000 + 1000);
    return () => { cancelAnimationFrame(raf); [t1, t2, t3].forEach(clearTimeout); root.style.overflow = ""; };
  }, []);

  if (phase === "done") return null;
  const num = new Intl.NumberFormat(ar ? "ar-SA" : "en-US").format(n);

  return (
    <div className={`preloader fixed inset-0 z-[100] ${phase === "out" ? "pre-out pointer-events-none" : ""}`} aria-hidden>
      <div className="pre-curtain-red absolute inset-0 bg-red" />
      <div className="pre-curtain absolute inset-0 bg-page flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 khatam opacity-[0.035]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" width={480} height={239} className="pre-logo relative h-[92px] sm:h-[110px] w-auto" />
        <svg viewBox="0 0 120 120" className="pre-star relative mt-6 size-[34px] text-red" fill="none" stroke="currentColor" strokeWidth="2.4">
          <rect className="pre-draw" pathLength={1} x="26" y="26" width="68" height="68" />
          <rect className="pre-draw" pathLength={1} x="26" y="26" width="68" height="68" transform="rotate(45 60 60)" style={{ animationDelay: "0.2s" }} />
        </svg>
        <div className="pre-fade text-[11px] uppercase tracking-[0.3em] text-ink-soft">
          {ar ? "رعاية تشعر بها في كل زيارة" : "Care that feels personal"}
        </div>
        <div className="absolute bottom-10 inset-x-8 sm:inset-x-16 flex items-end justify-between gap-6">
          <span className="font-display text-[clamp(48px,10vw,96px)] leading-none font-light text-ink tabular-nums">{num}</span>
          <div className="mb-3 h-px flex-1 max-w-[320px] bg-line relative overflow-hidden">
            <span className="absolute inset-y-0 start-0 bg-red" style={{ width: `${n}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
