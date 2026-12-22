"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { doctorPhotos, img, specialityPhotos } from "@/lib/images";
import { Arrow, ease } from "../ui";

const SLOTS = ["09:00", "10:30", "12:00", "13:30", "16:00", "17:30", "19:00", "20:30", "22:00"];

export default function BookingFlow({ t }: { t: Dict }) {
  const p = t.pages.book;
  const rtl = t.dir === "rtl";
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [city, setCity] = useState(0);
  const [branch, setBranch] = useState<string | null>(null);
  const [service, setService] = useState<number | null>(null);
  const [doctor, setDoctor] = useState<number>(-1);
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const [days, setDays] = useState<Date[]>([]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const slug = q.get("doctor");
    const k = slug ? t.doctors.items.findIndex((d) => d.slug === slug) : -1;
    if (k >= 0) setDoctor(k);
    const c = Number(q.get("city"));
    const b = q.get("branch");
    const d = Number(q.get("day"));
    const tm = q.get("time");
    if (b && t.branches.cities[c]?.list.includes(b)) {
      setCity(c);
      setBranch(b);
      setService(0);
      if (tm && d >= 0 && d < 10) {
        setDay(d);
        setTime(tm);
        if (q.get("note")) setNote(q.get("note") || "");
        setStep(4);
      }
    }
  }, [t]);

  useEffect(() => {
    const now = new Date();
    setDays(Array.from({ length: 10 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)));
  }, []);

  const fmtDay = useMemo(() => new Intl.DateTimeFormat(rtl ? "ar-SA-u-ca-gregory" : "en-GB", { weekday: "short" }), [rtl]);
  const fmtNum = useMemo(() => new Intl.DateTimeFormat(rtl ? "ar-SA-u-ca-gregory" : "en-GB", { day: "numeric" }), [rtl]);
  const fmtMonth = useMemo(() => new Intl.DateTimeFormat(rtl ? "ar-SA-u-ca-gregory" : "en-GB", { month: "short" }), [rtl]);
  const fmtFull = useMemo(() => new Intl.DateTimeFormat(rtl ? "ar-SA-u-ca-gregory" : "en-GB", { weekday: "long", day: "numeric", month: "long" }), [rtl]);

  const canNext = [branch !== null, service !== null, true, day !== null && time !== null, true][step];
  const go = (d: number) => {
    setDir(d);
    setStep((s) => Math.max(0, Math.min(4, s + d)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const summary = [
    { k: p.steps[0], v: branch ? `${branch} · ${t.booking.cities[city]}` : "—" },
    { k: p.steps[1], v: service !== null ? t.specialities.items[service].name : "—" },
    { k: p.steps[2], v: doctor >= 0 ? t.doctors.items[doctor].name : p.anyDoctor },
    { k: p.steps[3], v: day !== null && days[day] && time ? `${fmtFull.format(days[day])} · ${time}` : "—" },
  ];

  const send = () => {
    if (!name.trim() || phone.replace(/\D/g, "").length < 9) {
      setError(true);
      return;
    }
    const lines = [p.waIntro, ...summary.map((s) => `• ${s.k}: ${s.v}`), `• ${p.name}: ${name}`, `• ${p.phone}: ${phone}`];
    if (note.trim()) lines.push(`• ${p.note}: ${note}`);
    window.open(`https://wa.me/966112027500?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
    setDone(true);
  };

  const reset = () => {
    setStep(0); setBranch(null); setService(null); setDoctor(-1); setDay(null); setTime(null); setNote(""); setDone(false);
  };

  const slide = {
    enter: (d: number) => ({ opacity: 0, x: (rtl ? -1 : 1) * d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: (rtl ? 1 : -1) * d * 40 }),
  };

  const optBtn = (on: boolean) =>
    `rounded-2xl px-4 py-3.5 text-start text-[15px] ring-1 transition-all active:scale-[0.98] ${on ? "bg-ink text-paper ring-ink" : "bg-paper ring-line hover:ring-ink/40"}`;

  if (done)
    return (
      <section className="mx-auto max-w-[720px] px-5 sm:px-6 pb-20">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="rounded-[28px] bg-paper p-8 sm:p-12 text-center ring-1 ring-line">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }} className="mx-auto grid size-20 place-items-center rounded-full bg-red text-paper">
            <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5 }} /></svg>
          </motion.span>
          <h2 className="mt-6 font-display text-[36px] leading-tight">{p.done}</h2>
          <p className="mt-3 text-[16px] text-ink-soft">{p.doneSub}</p>
          <button onClick={reset} className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[15px] text-paper">{p.again}</button>
        </motion.div>
      </section>
    );

  return (
    <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pb-40 lg:pb-28">
      {/* Stepper */}
      <ol className="no-scrollbar -mx-5 sm:mx-0 flex gap-2 overflow-x-auto px-5 sm:px-0">
        {p.steps.map((s, i) => (
          <li key={s} className="flex shrink-0 items-center gap-2">
            <button onClick={() => i < step && go(i - step)} className={`flex items-center gap-2 rounded-full py-1.5 ps-1.5 pe-4 text-[13.5px] ring-1 transition-colors ${i === step ? "bg-ink text-paper ring-ink" : i < step ? "bg-paper ring-line text-ink" : "ring-line text-ink-soft"}`}>
              <span className={`grid size-6 place-items-center rounded-full text-[12px] ${i === step ? "bg-red" : i < step ? "bg-red text-paper" : "bg-sand"}`}>
                {i < step ? "✓" : new Intl.NumberFormat(rtl ? "ar-SA" : "en").format(i + 1)}
              </span>
              {s}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-5 h-1 rounded-full bg-sand overflow-hidden">
        <motion.div className="h-full bg-red rounded-full" animate={{ width: `${((step + 1) / 5) * 100}%` }} transition={{ duration: 0.6, ease }} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 min-h-[420px] overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, ease }}>
              {step === 0 && (
                <div>
                  <h2 className="font-display text-[28px] sm:text-[34px]">{p.city}</h2>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {t.booking.cities.map((c, i) => (
                      <button key={c} onClick={() => { setCity(i); setBranch(null); }} className={optBtn(city === i) + " text-center"}>{c}</button>
                    ))}
                  </div>
                  <h2 className="mt-10 font-display text-[28px] sm:text-[34px]">{p.branch}</h2>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {t.branches.cities[city].list.map((b) => (
                      <button key={b} onClick={() => setBranch(b)} className={optBtn(branch === b) + " flex items-center justify-between gap-3"}>
                        <span>{b}</span>
                        <span className={`size-5 rounded-full ring-2 ${branch === b ? "bg-red ring-paper" : "ring-line"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="font-display text-[28px] sm:text-[34px]">{p.service}</h2>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {t.specialities.items.map((s, i) => (
                      <button key={s.name} onClick={() => setService(i)} className={optBtn(service === i) + " flex items-center gap-3 !py-2.5"}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img(specialityPhotos[i], 160)} alt="" className="size-12 rounded-xl object-cover" />
                        <span className="flex-1">
                          <span className="block">{s.name}</span>
                          <span className={`block text-[12.5px] ${service === i ? "text-paper/70" : "text-ink-soft"}`}>{s.desc}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-display text-[28px] sm:text-[34px]">{p.doctor}</h2>
                  <button onClick={() => setDoctor(-1)} className={optBtn(doctor === -1) + " mt-4 w-full"}>{p.anyDoctor}</button>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {t.doctors.items.map((d, i) => (
                      <button key={d.name} onClick={() => setDoctor(i)} className={`${optBtn(doctor === i)} !p-2 flex flex-col`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img(doctorPhotos[i % doctorPhotos.length], 300)} alt="" className="aspect-square w-full rounded-xl object-cover object-top" />
                        <span className="mt-2 px-1 text-[14px] leading-tight">{d.name}</span>
                        <span className={`px-1 pb-1 text-[12px] ${doctor === i ? "text-paper/70" : "text-ink-soft"}`}>{d.role}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-display text-[28px] sm:text-[34px]">{p.date}</h2>
                  <div className="no-scrollbar snap-row -mx-5 sm:mx-0 mt-4 flex gap-2 overflow-x-auto px-5 sm:px-0 pb-1">
                    {days.map((d, i) => (
                      <button key={i} onClick={() => setDay(i)} className={`${optBtn(day === i)} w-[74px] shrink-0 !px-2 text-center`}>
                        <span className={`block text-[12px] ${day === i ? "text-paper/70" : "text-ink-soft"}`}>{fmtDay.format(d)}</span>
                        <span className="block font-display text-[26px] leading-tight">{fmtNum.format(d)}</span>
                        <span className={`block text-[11.5px] ${day === i ? "text-paper/70" : "text-ink-soft"}`}>{fmtMonth.format(d)}</span>
                      </button>
                    ))}
                  </div>
                  <h2 className="mt-10 font-display text-[28px] sm:text-[34px]">{p.time}</h2>
                  <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5" dir="ltr">
                    {SLOTS.map((s) => (
                      <button key={s} onClick={() => setTime(s)} className={optBtn(time === s) + " text-center tabular-nums"}>{s}</button>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="max-w-[560px]">
                  <h2 className="font-display text-[28px] sm:text-[34px]">{p.steps[4]}</h2>
                  {[
                    { label: p.name, v: name, set: setName, type: "text", ph: "", ac: "name" },
                    { label: p.phone, v: phone, set: setPhone, type: "tel", ph: p.phonePh, ac: "tel" },
                  ].map((f) => (
                    <label key={f.label} className="mt-4 block">
                      <span className="text-[13px] text-ink-soft">{f.label}</span>
                      <input value={f.v} onChange={(e) => { f.set(e.target.value); setError(false); }} type={f.type} autoComplete={f.ac} placeholder={f.ph} dir={f.type === "tel" ? "ltr" : undefined} className="mt-1.5 h-13 w-full rounded-2xl bg-paper px-4 text-[16px] ring-1 ring-line outline-none focus:ring-2 focus:ring-ink rtl:text-right" />
                    </label>
                  ))}
                  <label className="mt-4 block">
                    <span className="text-[13px] text-ink-soft">{p.note}</span>
                    <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-1.5 w-full rounded-2xl bg-paper p-4 text-[16px] ring-1 ring-line outline-none focus:ring-2 focus:ring-ink" />
                  </label>
                  {error && <p className="mt-3 text-[14px] text-red">{p.required}</p>}
                  <p className="mt-4 text-[12.5px] text-ink-soft">{p.preview}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 rounded-[24px] bg-ink p-6 text-paper">
            <h3 className="font-display text-[24px]">{p.summary}</h3>
            <dl className="mt-4 divide-y divide-paper/10">
              {summary.map((s) => (
                <div key={s.k} className="flex justify-between gap-4 py-3 text-[14px]">
                  <dt className="text-paper/55 shrink-0">{s.k}</dt>
                  <dd className="text-end">{s.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 hidden lg:flex gap-2">
              {step > 0 && <button onClick={() => go(-1)} className="h-12 rounded-full px-5 ring-1 ring-paper/25 text-[15px]">{p.back}</button>}
              {step < 4 ? (
                <button disabled={!canNext} onClick={() => go(1)} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-red text-[15px] disabled:opacity-40">{p.next}<Arrow /></button>
              ) : (
                <button onClick={send} className="h-12 flex-1 rounded-full bg-red text-[15px]">{p.send}</button>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile action footer, sits above the tab bar */}
      <div className="lg:hidden fixed inset-x-0 z-40 bottom-0 border-t border-line bg-page/95 backdrop-blur-xl px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] flex gap-2">
        {step > 0 && <button onClick={() => go(-1)} className="h-12 rounded-full px-5 ring-1 ring-line text-[15px]">{p.back}</button>}
        {step < 4 ? (
          <button disabled={!canNext} onClick={() => go(1)} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-red text-[15px] text-paper disabled:opacity-40">{p.next}<Arrow /></button>
        ) : (
          <button onClick={send} className="h-12 flex-1 rounded-full bg-red text-[15px] text-paper">{p.send}</button>
        )}
      </div>
    </section>
  );
}
