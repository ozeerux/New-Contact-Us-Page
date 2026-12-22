"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { ease } from "../../ui";
import { mapsUrl } from "./shared";
import SectionTag from "./SectionTag";

/* "Visit Farabi Clinics" — Saudi Arabia drawn as a dot matrix with live city pins.
   Pick a city → its branches; pick a branch → live Google map + directions. */

const W = 440, H = 340;
const P = (lon: number, lat: number) => [(lon - 34) * 20, (33 - lat) * 20] as const;
// Simplified outline of Saudi Arabia (lon, lat)
const OUTLINE: [number, number][] = [
  [34.95, 29.35], [36.5, 29.5], [38.0, 30.5], [37.0, 31.5], [39.2, 32.15], [40.4, 31.95], [42.1, 31.1],
  [44.7, 29.2], [46.5, 29.1], [47.7, 28.5], [48.4, 28.5], [48.8, 27.7], [49.6, 26.9], [50.2, 26.2],
  [50.1, 25.5], [50.8, 24.75], [51.6, 24.3], [52.6, 22.9], [55.2, 22.7], [55.7, 22.0], [55.0, 20.0],
  [52.0, 19.0], [48.2, 18.2], [46.4, 17.3], [44.4, 17.4], [43.3, 16.7], [42.8, 16.4], [42.3, 17.5],
  [41.2, 19.1], [40.0, 20.6], [39.1, 21.7], [38.9, 22.5], [37.5, 24.3], [36.6, 25.7], [35.6, 27.4], [34.6, 28.1],
];
const OUTLINE_D = "M" + OUTLINE.map(([lo, la]) => P(lo, la).map((v) => v.toFixed(1)).join(",")).join("L") + "Z";
const PINS = [P(46.72, 24.71), P(39.61, 24.47), P(50.1, 26.43), P(42.73, 18.3)]; // Riyadh, Madinah, Dammam, Khamis Mushait
const EN = ["Riyadh", "Madinah", "Dammam", "Khamis Mushait"];

export default function BranchMap({ t }: { t: Dict }) {
  const c = t.contact2.a.c3;
  const ar = t.lang === "ar";
  const cities = [0, 1, 2, 3].map((k) => ({
    name: t.branches.cities[k]?.name ?? t.contact2.a.lead.regions[k],
    list: t.branches.cities[k]?.list ?? [t.contact2.a.lead.regions[k]],
  }));
  const [city, setCity] = useState(0);
  const [branch, setBranch] = useState(0);
  const cur = cities[city];
  const b = cur.list[branch] ?? cur.list[0];
  const q = `Farabi Clinics ${b} ${EN[city]}`;
  const count = (n: number) => (ar ? `${new Intl.NumberFormat("ar-SA").format(n)} ${n > 2 && n < 11 ? "فروع" : "فرع"}` : `${n} ${n === 1 ? "branch" : "branches"}`);
  const pick = (k: number) => { setCity(k); setBranch(0); };

  return (
    <section className="mx-auto max-w-[1200px] px-4">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0e0e0e] text-white">
        <div className="pointer-events-none absolute -top-40 start-1/3 size-[520px] rounded-full bg-[#c21c22]/25 blur-[120px]" />
        <div className="relative grid lg:grid-cols-12">
          {/* Map */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            <SectionTag dark>{c.findPill}</SectionTag>
            <h2 className="mt-5 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05]">{c.findTitle}</h2>
            <p className="mt-3 max-w-[44ch] text-[15px] text-white/60">{c.findSub}</p>

            <div className="relative mt-6 w-full" style={{ aspectRatio: `${W}/${H}` }} dir="ltr">
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
                <defs>
                  <pattern id="ksa-dots" width="7" height="7" patternUnits="userSpaceOnUse">
                    <circle cx="3.5" cy="3.5" r="1.35" fill="rgb(255 255 255 / 0.28)" />
                  </pattern>
                  <clipPath id="ksa-clip"><path d={OUTLINE_D} /></clipPath>
                  <radialGradient id="ksa-glow">
                    <stop offset="0" stopColor="#c21c22" stopOpacity=".55" />
                    <stop offset="1" stopColor="#c21c22" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width={W} height={H} fill="url(#ksa-dots)" clipPath="url(#ksa-clip)" />
                <path d={OUTLINE_D} fill="none" stroke="rgb(255 255 255 / .18)" strokeWidth="1" />
                <circle cx={PINS[city][0]} cy={PINS[city][1]} r="70" fill="url(#ksa-glow)" clipPath="url(#ksa-clip)" className="transition-all duration-700" />
                {/* routes from Riyadh (home since 1990) */}
                {PINS.slice(1).map(([x, y], k) => {
                  const [rx, ry] = PINS[0];
                  const mx = (rx + x) / 2, my = Math.min(ry, y) - 40;
                  const on = city === k + 1 || city === 0;
                  return <path key={k} d={`M${rx},${ry} Q${mx},${my} ${x},${y}`} fill="none" stroke="#c21c22" strokeWidth={on ? 1.6 : 1} strokeOpacity={on ? 0.9 : 0.35} strokeDasharray="4 5" className="route-flow" />;
                })}
              </svg>

              {PINS.map(([x, y], k) => {
                const on = city === k;
                return (
                  <button key={k} type="button" onClick={() => pick(k)} aria-pressed={on}
                    style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2">
                    <span className="relative grid place-items-center">
                      <span className={`absolute rounded-full bg-[#c21c22] ${on ? "size-10 animate-ping opacity-40" : "size-6 opacity-0"}`} />
                      <span className={`relative grid place-items-center rounded-full ring-2 transition-all ${on ? "size-5 bg-[#c21c22] ring-white" : "size-3.5 bg-white ring-[#c21c22] group-hover:scale-125"}`} />
                    </span>
                    <span dir={t.dir} className={`absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] sm:text-[12.5px] transition-colors ${on ? "bg-white text-black" : "bg-black/60 text-white/85 ring-1 ring-white/15 group-hover:bg-white/15"}`}>
                      {cities[k].name} <span className={on ? "text-[#c21c22]" : "text-white/50"}>· {cities[k].list.length}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-s border-white/10 p-6 sm:p-8 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div key={city} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }} className="flex flex-col flex-1">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-[13px] text-white/50">{count(cur.list.length)}</div>
                    <div className="text-[34px] font-bold leading-tight">{cur.name}</div>
                  </div>
                  <span className="text-[40px] font-bold leading-none text-[#c21c22]/80 tabular-nums">{ar ? ["٠١", "٠٢", "٠٣", "٠٤"][city] : `0${city + 1}`}</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 max-h-[148px] overflow-y-auto pe-1">
                  {cur.list.map((x, k) => (
                    <button key={x} type="button" onClick={() => setBranch(k)} aria-pressed={branch === k}
                      className={`rounded-full px-3 py-1.5 text-[13px] transition-colors ${branch === k ? "bg-[#c21c22] text-white" : "bg-white/8 text-white/75 ring-1 ring-white/10 hover:bg-white/15"}`}>{x}</button>
                  ))}
                </div>

                <div className="relative mt-5 flex-1 min-h-[220px] overflow-hidden rounded-[20px] bg-[#1a1a1a] ring-1 ring-white/10">
                  <iframe key={q} title={b} src={`https://www.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed`} loading="lazy"
                    className="absolute inset-0 size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
                  <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-2xl bg-black/80 px-4 py-3 backdrop-blur">
                    <div className="min-w-0">
                      <div className="truncate text-[14px] font-medium">{b}</div>
                      <div className="text-[12px] text-white/55">{cur.name}</div>
                    </div>
                  </div>
                </div>

                <a href={mapsUrl(b, EN[city])} target="_blank" rel="noreferrer"
                  className="group mt-4 inline-flex h-12 w-full items-center justify-between gap-3 rounded-full bg-white ps-6 pe-1.5 text-[15px] text-black">
                  {c.directions}
                  <span className="grid size-9 place-items-center rounded-full bg-[#c21c22] text-white transition-transform group-hover:rotate-45 rtl:group-hover:-rotate-45">
                    <svg viewBox="0 0 16 16" className="size-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12L12 4M6 4h6v6" /></svg>
                  </span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
