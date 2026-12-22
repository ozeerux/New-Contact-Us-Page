"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { doctorPhotos, img } from "@/lib/images";
import { Arrow, Photo, SplitHeading, ease } from "../ui";

const QUAL_ICONS = [
  "M3 9l9-5 9 5-9 5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5",
  "M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z",
  "M12 3l7 3.5v5.5c0 4.5-3.2 7.8-7 9-3.8-1.2-7-4.5-7-9V6.5zM8.8 12l2.2 2.2 4.4-4.4",
  "M4 5h16v11H8l-4 4zM8 9h8M8 12h5",
];

const SLOTS = [["10:30", "16:00", "19:30"], ["09:00", "13:30", "20:00"], ["11:00", "17:30", "21:00"], ["10:00", "15:00", "18:30"], ["12:00", "16:30", "22:00"]];

export default function DoctorProfile({ t, index }: { t: Dict; index: number }) {
  const p = t.profile;
  const doc = t.doctors.items[index];
  const rtl = t.dir === "rtl";
  const bookUrl = `${href(t.lang, "/book")}?doctor=${doc.slug}`;
  const fill = (s: string) => s.replace("{name}", doc.name).replace("{role}", doc.role);
  const [days, setDays] = useState<Date[]>([]);
  const [treat, setTreat] = useState<number | null>(null);
  const [city, setCity] = useState(0);
  const [branch, setBranch] = useState<string | null>(null);
  const [slot, setSlot] = useState<{ d: number; t: string } | null>(null);
  const txList = p.tx[doc.type as "pros"];
  const num = new Intl.NumberFormat(rtl ? "ar-SA" : "en-US");
  const complete = treat !== null && branch !== null && slot !== null;
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const now = new Date();
    setDays(Array.from({ length: 5 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i + 1)));
  }, []);
  const fmt = useMemo(() => new Intl.DateTimeFormat(rtl ? "ar-SA-u-ca-gregory" : "en-GB", { weekday: "short", day: "numeric", month: "short" }), [rtl]);
  const summary =
    complete && days[slot!.d] ? `${txList[treat!]} · ${branch} · ${fmt.format(days[slot!.d])} ${slot!.t}` : "";
  const continueUrl = complete
    ? `${href(t.lang, "/checkout")}?doctor=${doc.slug}&city=${city}&branch=${encodeURIComponent(branch!)}&day=${slot!.d + 1}&time=${encodeURIComponent(slot!.t)}&note=${encodeURIComponent(txList[treat!])}`
    : "#book-panel";
  const others = t.doctors.items.map((d, i) => ({ ...d, i })).filter((d) => d.i !== index).slice(0, 4);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <>
      <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pt-6 sm:pt-10 pb-16">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-ink-soft" aria-label="Breadcrumb">
          <a href={href(t.lang, "/")} className="hover:text-red transition-colors">{t.crumbHome}</a>
          <span className="text-line">/</span>
          <a href={href(t.lang, "/doctors")} className="hover:text-red transition-colors">{p.crumb}</a>
          <span className="text-line">/</span>
          <span className="text-ink">{doc.name}</span>
        </nav>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0 round 999px 999px 28px 28px)" }}
              animate={{ clipPath: "inset(0% 0 0 0 round 999px 999px 28px 28px)" }}
              transition={{ duration: 1.2, ease }}
              className="lg:sticky lg:top-28 relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[28px] bg-red-soft"
            >
              <Photo src={img(doctorPhotos[index % doctorPhotos.length], 1000)} alt={doc.name} className="absolute inset-0 !bg-red-soft" imgClassName="object-[50%_18%]" />
              <span className="absolute bottom-4 start-4 rounded-full bg-paper/90 px-3 py-1 text-[11.5px] text-ink-soft backdrop-blur">{p.note.split("—")[0].trim()}</span>
            </motion.div>
          </div>

          {/* Details */}
          <div className="lg:col-span-7 min-w-0">
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="inline-block rounded-full bg-red-soft px-3 py-1 text-[13px] text-red-deep">
              {doc.role}
            </motion.span>
            <SplitHeading as="h1" text={doc.name} className="font-display mt-4 text-[clamp(40px,5.6vw,84px)] leading-[1]" />

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.3 }} className="mt-7 flex flex-wrap gap-2.5">
              <a href="#book-panel" className="group inline-flex h-12 items-center gap-2 rounded-full bg-red px-6 text-[15px] text-paper hover:bg-red-deep transition-colors">
                {p.book}
                <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
              <a href={`https://wa.me/966112027500?text=${encodeURIComponent(doc.name)}`} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-full px-6 text-[15px] ring-1 ring-line hover:ring-ink transition-colors">{p.ask}</a>
              <button onClick={copy} className="inline-flex h-12 items-center rounded-full px-5 text-[15px] text-ink-soft hover:text-ink transition-colors">{copied ? p.copied : p.share}</button>
            </motion.div>

            {/* Facts */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {p.facts.map((f, k) => (
                <motion.div key={f.k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.35 + k * 0.06 }} className="rounded-[20px] bg-paper p-4 sm:p-5 ring-1 ring-line">
                  <div className="text-[12.5px] text-ink-soft">{f.k}</div>
                  <div className="mt-1 text-[15px] sm:text-[16px] font-medium leading-snug">{fill(f.v)}</div>
                </motion.div>
              ))}
            </div>

            {/* About */}
            <div className="mt-12">
              <h2 className="font-display text-[26px] sm:text-[30px]">{p.about}</h2>
              <p className="mt-3 max-w-[640px] text-[16px] sm:text-[17px] leading-relaxed text-ink-soft">{fill(p.aboutTpl)}</p>
            </div>

            {/* Booking panel: treatment → branch → date & time */}
            <div id="book-panel" className="mt-12 scroll-mt-28 rounded-[28px] bg-ink p-5 sm:p-8 text-paper">
              <h2 className="font-display text-[24px] sm:text-[30px] leading-tight">{fill(p.panelTitle)}</h2>
              <ol className="mt-4 flex flex-wrap gap-2">
                {p.steps.map((label, k) => {
                  const done = [treat !== null, branch !== null, slot !== null][k];
                  return (
                    <li key={label} className={`inline-flex items-center gap-2 rounded-full py-1 ps-1 pe-3 text-[13px] ring-1 transition-colors ${done ? "bg-paper/10 ring-paper/20" : "ring-paper/15 text-paper/60"}`}>
                      <span className={`grid size-6 place-items-center rounded-full text-[12px] ${done ? "bg-red text-paper" : "bg-paper/10"}`}>{done ? "✓" : num.format(k + 1)}</span>
                      {label}
                    </li>
                  );
                })}
              </ol>

              {/* 1 Treatment */}
              <h3 className="mt-8 text-[15px] text-paper/70">{num.format(1)}. {p.chooseTreatment}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {txList.map((x, k) => (
                  <button key={x} onClick={() => setTreat(k)} aria-pressed={treat === k} className={`rounded-full px-4 py-2.5 text-[14.5px] transition-all active:scale-95 ${treat === k ? "bg-red text-paper" : "bg-paper/[0.08] ring-1 ring-paper/15 hover:bg-paper/15"}`}>
                    {x}
                  </button>
                ))}
              </div>

              {/* 2 Branch */}
              <h3 className="mt-8 text-[15px] text-paper/70">{num.format(2)}. {p.chooseBranch}</h3>
              <div className="mt-3 inline-flex rounded-full bg-paper/[0.08] p-1">
                {t.booking.cities.map((c, k) => (
                  <button key={c} onClick={() => { setCity(k); setBranch(null); }} className={`relative rounded-full px-4 py-2 text-[14px] transition-colors ${city === k ? "text-ink" : "text-paper/70 hover:text-paper"}`}>
                    {city === k && <motion.span layoutId="prof-city" className="absolute inset-0 rounded-full bg-paper" transition={{ duration: 0.4, ease }} />}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.branches.cities[city].list.map((b) => (
                  <button key={b} onClick={() => setBranch(b)} aria-pressed={branch === b} className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[14px] transition-all active:scale-95 ${branch === b ? "bg-red text-paper" : "bg-paper/[0.08] ring-1 ring-paper/15 hover:bg-paper/15"}`}>
                    <svg viewBox="0 0 20 20" className="size-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M10 18s-5-4.6-5-8.8a5 5 0 0110 0C15 13.4 10 18 10 18z" /><circle cx="10" cy="9" r="1.8" /></svg>
                    {b}
                  </button>
                ))}
              </div>

              {/* 3 Date & time */}
              <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] text-paper/70">{num.format(3)}. {p.chooseTime}</h3>
                <span className="text-[12px] text-paper/45">{p.sampleTimes}</span>
              </div>
              <div className="no-scrollbar snap-row mt-3 -mx-5 sm:mx-0 flex gap-2.5 overflow-x-auto px-5 sm:px-0">
                {days.map((d, k) => (
                  <div key={k} className="w-[140px] shrink-0 rounded-2xl bg-paper/[0.05] p-3 ring-1 ring-paper/10">
                    <div className="text-[13px] text-paper/70">{fmt.format(d)}</div>
                    <div className="mt-2.5 flex flex-col gap-1.5" dir="ltr">
                      {SLOTS[k].map((tm) => {
                        const on = slot?.d === k && slot.t === tm;
                        return (
                          <button key={tm} onClick={() => setSlot({ d: k, t: tm })} aria-pressed={on} className={`rounded-xl py-2 text-center text-[14px] tabular-nums transition-all active:scale-95 ${on ? "bg-red text-paper" : "bg-paper/10 hover:bg-paper/20"}`}>{tm}</button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary + continue */}
              <div className="mt-8 flex flex-col gap-4 border-t border-paper/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 text-[14px]">
                  <div className="text-paper/50">{p.selected}</div>
                  <div className="mt-1 leading-snug">{complete ? summary : <span className="text-paper/60">{p.incomplete}</span>}</div>
                </div>
                <a
                  href={complete ? continueUrl : "#book-panel"}
                  aria-disabled={!complete}
                  className={`group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[15px] transition-colors ${complete ? "bg-red text-paper hover:bg-paper hover:text-red" : "pointer-events-none bg-paper/10 text-paper/40"}`}
                >
                  {p.continue}
                  <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </a>
              </div>
            </div>

            {/* Qualifications */}
            <div className="mt-12">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-[26px] sm:text-[30px]">{p.qualifications}</h2>
                <span className="rounded-full bg-sand px-2.5 py-0.5 text-[12px] text-ink-soft">{p.qual.sample}</span>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {p.qual.items[doc.type as "pros"].map((q, k) => (
                  <motion.li key={q.k} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: k * 0.06 }} className="flex items-start gap-4 rounded-[20px] bg-paper p-5 ring-1 ring-line">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-red-soft text-red">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={QUAL_ICONS[k]} /></svg>
                    </span>
                    <div>
                      <div className="text-[12.5px] text-ink-soft">{q.k}</div>
                      <div className="mt-0.5 text-[15.5px] font-medium leading-snug">{q.v}</div>
                    </div>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-3 text-[12.5px] text-ink-soft">{p.qual.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Other doctors */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pb-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(28px,3.4vw,48px)] leading-tight">{p.others}</h2>
          <a href={href(t.lang, "/doctors")} className="inline-flex shrink-0 items-center gap-2 text-[14.5px] border-b border-ink pb-0.5 hover:text-red hover:border-red transition-colors">{t.doctors.cta}<Arrow className="size-3.5" /></a>
        </div>
        <div className="no-scrollbar snap-row mt-6 -mx-5 sm:mx-0 flex gap-3 overflow-x-auto px-5 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {others.map((o) => (
            <a key={o.slug} href={href(t.lang, `/doctors/${o.slug}`)} className="group w-[60%] sm:w-[36%] shrink-0 lg:w-auto">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[22px] bg-red-soft">
                <Photo src={img(doctorPhotos[o.i % doctorPhotos.length], 600)} alt={o.name} className="absolute inset-0 !bg-red-soft" imgClassName="object-[50%_18%] group-hover:scale-[1.05] !duration-[1.2s]" />
              </div>
              <h3 className="font-display mt-3 text-[19px] leading-tight group-hover:text-red transition-colors">{o.name}</h3>
              <p className="text-[13.5px] text-ink-soft">{o.role}</p>
            </a>
          ))}
        </div>
        <p className="mt-8 text-[12px] text-ink-soft/80">{p.note}</p>
      </section>
    </>
  );
}
