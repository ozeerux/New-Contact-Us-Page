"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { doctorPhotos, img } from "@/lib/images";
import { Arrow, Emph, ease } from "../ui";

type Booking = { doctor: number; city: number; branch: string; day: number; time: string; treat: string };

const PAY_ICONS: Record<string, string> = {
  clinic: "M4 10l8-6 8 6v9a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z",
  mada: "M3 6h18v12H3zM3 10h18M7 15h4",
  apple: "M15.5 4.5c-.8.9-2 1.5-3 1.4-.1-1.1.4-2.2 1.1-2.9.8-.9 2.1-1.5 3-1.5.1 1.1-.3 2.2-1.1 3zM18.5 17c-.6 1.3-.9 1.9-1.6 3-1 1.5-2.4 3.3-4.1 3.3-1.5 0-1.9-1-4-1s-2.5 1-4 1C3.1 23.3 1.8 21.7.8 20.2-2 16-2.3 11 .9 8.6c1-1.5 2.6-2.4 4.1-2.4 1.6 0 2.6.9 3.9.9 1.3 0 2-.9 3.9-.9 1.3 0 2.8.7 3.8 2-3.4 1.9-2.8 6.7.1 8.8z",
  tabby: "M4 7h16M4 12h16M4 17h10",
};

function Card({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[26px] bg-paper p-5 sm:p-7 ring-1 ring-line">
      <h2 className="flex items-center gap-3 font-display text-[22px] sm:text-[26px]">
        <span className="grid size-8 place-items-center rounded-full bg-ink text-[14px] text-paper">{n}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Seg({ items, value, onChange, id }: { items: string[]; value: number; onChange: (i: number) => void; id: string }) {
  return (
    <div className="inline-flex rounded-full bg-page p-1 ring-1 ring-line">
      {items.map((x, k) => (
        <button key={x} type="button" onClick={() => onChange(k)} className={`relative rounded-full px-5 py-2 text-[14.5px] transition-colors ${value === k ? "text-paper" : "text-ink-soft hover:text-ink"}`}>
          {value === k && <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.4, ease }} />}
          <span className="relative">{x}</span>
        </button>
      ))}
    </div>
  );
}

export default function CheckoutFlow({ t }: { t: Dict }) {
  const c = t.checkout;
  const rtl = t.dir === "rtl";
  const [b, setB] = useState<Booking | null | undefined>(undefined);
  const [forWho, setForWho] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [ins, setIns] = useState(0);
  const [provider, setProvider] = useState("");
  const [policy, setPolicy] = useState("");
  const [pay, setPay] = useState("clinic");
  const [terms, setTerms] = useState(false);
  const [remind, setRemind] = useState(true);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const doctor = t.doctors.items.findIndex((d) => d.slug === q.get("doctor"));
    const city = Number(q.get("city"));
    const branch = q.get("branch") || "";
    const day = Number(q.get("day"));
    const time = q.get("time") || "";
    const treat = q.get("note") || "";
    const ok = doctor >= 0 && t.branches.cities[city]?.list.includes(branch) && time && day >= 0;
    setB(ok ? { doctor, city, branch, day, time, treat } : null);
  }, [t]);

  const date = useMemo(() => {
    if (!b) return null;
    const n = new Date();
    const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + b.day);
    const [h, m] = b.time.split(":").map(Number);
    d.setHours(h, m, 0, 0);
    return d;
  }, [b]);
  const fmtDate = new Intl.DateTimeFormat(rtl ? "ar-SA-u-ca-gregory" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
  const when = date && b ? `${fmtDate.format(date)} · ${b.time}` : "";

  if (b === undefined) return <div className="min-h-[60vh]" />;
  if (b === null)
    return (
      <section className="mx-auto max-w-[720px] px-5 py-24 text-center">
        <p className="text-[18px] text-ink-soft">{c.missing}</p>
        <a href={href(t.lang, "/doctors")} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-red px-6 text-[15px] text-paper">{c.missingCta}<Arrow /></a>
      </section>
    );

  const doc = t.doctors.items[b.doctor];
  const city = t.booking.cities[b.city];
  const enCity = ["Riyadh", "Madinah", "Dammam"][b.city];
  const payT = c.pay.find((x) => x.k === pay)!.t;
  const backToProfile = `${href(t.lang, `/doctors/${doc.slug}`)}#book-panel`;

  const validate = () => {
    const e: Record<string, boolean> = {
      name: name.trim().length < 3,
      phone: !/^(05\d{8}|\+?9665\d{8})$/.test(phone.replace(/[\s-]/g, "")),
      provider: ins === 1 && !provider,
      terms: !terms,
    };
    setErrors(e);
    return !Object.values(e).some(Boolean);
  };
  const confirm = () => {
    if (!validate()) {
      document.querySelector("[data-err='true']")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setDone(`FRB-${Math.floor(100000 + Math.random() * 900000)}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const rows = [
    { k: c.treatment, v: b.treat || "—" },
    { k: c.branch, v: `${b.branch} · ${city}` },
    { k: c.when, v: when },
  ];

  const field = "mt-1.5 w-full rounded-2xl bg-page px-4 text-[16px] ring-1 ring-line outline-none transition-shadow focus:ring-2 focus:ring-ink";
  const err = (k: keyof typeof c.errors) =>
    errors[k] ? <p data-err="true" className="mt-1.5 text-[13.5px] text-red">{c.errors[k]}</p> : null;
  const num = (n: number) => new Intl.NumberFormat(rtl ? "ar-SA" : "en").format(n);

  /* ---------------- Confirmation ---------------- */
  if (done && date) {
    const pad = (n: number) => String(n).padStart(2, "0");
    const stamp = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const end = new Date(date.getTime() + 30 * 60000);
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Farabi Clinics//Booking//EN", "BEGIN:VEVENT",
      `UID:${done}@farabiclinics.com`, `DTSTART:${stamp(date)}`, `DTEND:${stamp(end)}`,
      `SUMMARY:${doc.name} — Farabi Clinics`, `LOCATION:Farabi Clinics ${b.branch}, ${enCity}`,
      `DESCRIPTION:${b.treat} · ${done}`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const icsUrl = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
    const wa = `https://wa.me/966112027500?text=${encodeURIComponent([`${c.done.ref}: ${done}`, `${c.doctor}: ${doc.name}`, ...rows.map((r) => `${r.k}: ${r.v}`), `${c.done.patient}: ${name} (${phone})`, `${c.done.payLabel}: ${payT}`].join("\n"))}`;

    return (
      <section className="mx-auto max-w-[760px] px-5 sm:px-6 pt-8 pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="overflow-hidden rounded-[32px] bg-paper ring-1 ring-line">
          <div className="relative bg-ink px-6 sm:px-10 pt-10 pb-12 text-paper text-center">
            <div className="pointer-events-none absolute inset-0 khatam-light opacity-[0.07]" />
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 }} className="relative mx-auto grid size-20 place-items-center rounded-full bg-red">
              <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.45, duration: 0.5 }} />
              </svg>
            </motion.span>
            <h1 className="relative font-display mt-6 text-[clamp(32px,5vw,52px)] leading-[1.1]"><Emph text={c.done.title} className="text-[#ff8a8f]" /></h1>
            <p className="relative mt-3 text-[16px] text-paper/70">{c.done.sub}</p>
            <div className="relative mt-6 inline-flex items-center gap-3 rounded-full bg-paper/10 px-4 py-2 ring-1 ring-paper/15">
              <span className="text-[13px] text-paper/60">{c.done.ref}</span>
              <span className="font-display text-[18px] tracking-wider" dir="ltr">{done}</span>
            </div>
          </div>

          {/* Ticket tear */}
          <div className="relative h-0 border-t-2 border-dashed border-line">
            <span className="absolute -top-4 -start-4 size-8 rounded-full bg-page" />
            <span className="absolute -top-4 -end-4 size-8 rounded-full bg-page" />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(doctorPhotos[b.doctor % doctorPhotos.length], 200)} alt="" className="size-16 rounded-2xl object-cover object-top" />
              <div>
                <div className="font-display text-[22px] leading-tight">{doc.name}</div>
                <div className="text-[14px] text-ink-soft">{doc.role}</div>
              </div>
            </div>
            <dl className="mt-6 grid gap-x-6 sm:grid-cols-2">
              {[...rows, { k: c.done.patient, v: name }, { k: c.done.payLabel, v: ins === 1 ? `${c.insurance[1]} · ${provider}` : payT }].map((r) => (
                <div key={r.k} className="border-t border-line py-3.5">
                  <dt className="text-[12.5px] text-ink-soft">{r.k}</dt>
                  <dd className="mt-0.5 text-[15.5px] font-medium">{r.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 grid gap-2 sm:grid-cols-3">
              <a href={icsUrl} download={`farabi-${done}.ics`} className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-ink text-[14.5px] text-paper hover:bg-red transition-colors">
                <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><rect x="3" y="4" width="14" height="13" rx="2.5" /><path d="M3 8h14M7 2.5v3M13 2.5v3M10 10.5v4M8 12.5h4" /></svg>
                {c.done.calendar}
              </a>
              <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Farabi Clinics ${b.branch} ${enCity}`)}`} className="flex h-12 items-center justify-center rounded-2xl ring-1 ring-line text-[14.5px] hover:ring-ink transition-shadow">{c.done.directions}</a>
              <a target="_blank" rel="noreferrer" href={wa} className="flex h-12 items-center justify-center rounded-2xl bg-[#1fa855] text-[14.5px] text-paper hover:opacity-90">{c.done.whatsapp}</a>
            </div>
            <a href={href(t.lang, "/")} className="mt-6 inline-flex items-center gap-2 text-[14.5px] text-ink-soft hover:text-ink">{c.done.home}<Arrow className="size-3.5" /></a>
            <p className="mt-6 text-[12px] text-ink-soft/80">{c.preview}</p>
          </div>
        </motion.div>
      </section>
    );
  }

  /* ---------------- Checkout ---------------- */
  return (
    <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pt-6 sm:pt-10 pb-40 lg:pb-24">
      <a href={backToProfile} className="inline-flex items-center gap-2 text-[14px] text-ink-soft hover:text-ink">
        <Arrow className="size-3.5 -scale-x-100 rtl:scale-x-100" />
        {doc.name}
      </a>
      <div className="mt-5 flex items-center gap-3 text-[13px] tracking-[0.08em] uppercase text-ink-soft"><span className="h-px w-8 bg-red" />{c.kicker}</div>
      <h1 className="font-display mt-4 text-[clamp(38px,5.4vw,76px)] leading-[1.02]"><Emph text={c.title} /></h1>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Summary (top on mobile, side on desktop) */}
        <aside className="lg:col-span-5 lg:order-2">
          <div className="lg:sticky lg:top-28 overflow-hidden rounded-[26px] bg-ink text-paper">
            <div className="flex items-center gap-4 p-5 sm:p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(doctorPhotos[b.doctor % doctorPhotos.length], 200)} alt="" className="size-16 rounded-2xl object-cover object-top" />
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] text-paper/55">{c.summary}</div>
                <div className="font-display text-[21px] leading-tight">{doc.name}</div>
                <div className="text-[13.5px] text-paper/65">{doc.role}</div>
              </div>
              <a href={backToProfile} className="shrink-0 rounded-full px-3 py-1.5 text-[13px] ring-1 ring-paper/25 hover:bg-paper/10">{c.change}</a>
            </div>
            <dl className="border-t border-paper/10 px-5 sm:px-6">
              {rows.map((r) => (
                <div key={r.k} className="flex justify-between gap-4 border-b border-paper/10 py-3.5 text-[14.5px]">
                  <dt className="text-paper/55 shrink-0">{r.k}</dt>
                  <dd className="text-end">{r.v}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 py-3.5 text-[14.5px]">
                <dt className="text-paper/55">{c.fee}</dt>
                <dd className="text-end">{c.feeVal}</dd>
              </div>
            </dl>
            <div className="mx-5 sm:mx-6 mb-5 rounded-2xl bg-red/90 px-4 py-3 text-[13px]">{c.appDiscount}</div>
            <div className="hidden lg:block px-6 pb-6">
              <button onClick={confirm} className="group flex h-13 w-full items-center justify-center gap-2 rounded-full bg-paper text-[16px] font-medium text-ink hover:bg-red hover:text-paper transition-colors">
                {c.confirm}
                <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </button>
              <p className="mt-3 text-center text-[11.5px] text-paper/45">{c.preview}</p>
            </div>
          </div>
        </aside>

        {/* Form */}
        <div className="lg:col-span-7 lg:order-1 flex flex-col gap-4">
          <Card n={num(1)} title={c.patientTitle}>
            <Seg id="who" items={c.forWho} value={forWho} onChange={setForWho} />
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="text-[13px] text-ink-soft">{c.name}</span>
                <input value={name} onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: false })); }} autoComplete={forWho === 0 ? "name" : "off"} className={`${field} h-12 ${errors.name ? "ring-red" : ""}`} />
                {err("name")}
              </label>
              <label className="block">
                <span className="text-[13px] text-ink-soft">{c.phone}</span>
                <input value={phone} onChange={(e) => { setPhone(e.target.value); setErrors((x) => ({ ...x, phone: false })); }} type="tel" inputMode="tel" dir="ltr" placeholder={c.phonePh} autoComplete="tel" className={`${field} h-12 rtl:text-right ${errors.phone ? "ring-red" : ""}`} />
                {err("phone")}
              </label>
              <label className="block">
                <span className="text-[13px] text-ink-soft">{c.email}</span>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" dir="ltr" autoComplete="email" className={`${field} h-12 rtl:text-right`} />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[13px] text-ink-soft">{c.notes}</span>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className={`${field} py-3`} />
              </label>
            </div>
          </Card>

          <Card n={num(2)} title={c.insuranceTitle}>
            <Seg id="ins" items={c.insurance} value={ins} onChange={(k) => { setIns(k); setErrors((x) => ({ ...x, provider: false })); }} />
            <AnimatePresence initial={false}>
              {ins === 1 && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <div className="grid gap-4 pt-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[13px] text-ink-soft">{c.provider}</span>
                      <select value={provider} onChange={(e) => { setProvider(e.target.value); setErrors((x) => ({ ...x, provider: false })); }} className={`field-select ${field} h-12 pe-9 [background-position:right_14px_center] rtl:[background-position:left_14px_center] ${errors.provider ? "ring-red" : ""}`}>
                        <option value="">{c.providerPh}</option>
                        {c.providers.map((x) => (<option key={x}>{x}</option>))}
                      </select>
                      {err("provider")}
                    </label>
                    <label className="block">
                      <span className="text-[13px] text-ink-soft">{c.policy}</span>
                      <input value={policy} onChange={(e) => setPolicy(e.target.value)} dir="ltr" className={`${field} h-12 rtl:text-right`} />
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          <Card n={num(3)} title={c.payTitle}>
            <div className="grid gap-2 sm:grid-cols-2" role="radiogroup">
              {c.pay.map((m) => {
                const on = pay === m.k;
                return (
                  <button key={m.k} type="button" role="radio" aria-checked={on} onClick={() => setPay(m.k)} className={`flex items-start gap-3 rounded-2xl p-4 text-start ring-1 transition-all active:scale-[0.99] ${on ? "bg-ink text-paper ring-ink" : "bg-page ring-line hover:ring-ink/40"}`}>
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${on ? "bg-red" : "bg-paper text-red"}`}>
                      <svg viewBox="0 0 24 24" className="size-5" fill={m.k === "apple" ? "currentColor" : "none"} stroke={m.k === "apple" ? "none" : "currentColor"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d={PAY_ICONS[m.k]} transform={m.k === "apple" ? "translate(4 0) scale(0.8)" : undefined} />
                      </svg>
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-medium">{m.t}</span>
                      <span className={`block text-[13px] ${on ? "text-paper/65" : "text-ink-soft"}`}>{m.d}</span>
                    </span>
                    <span className={`mt-1 size-5 shrink-0 rounded-full ring-2 ${on ? "bg-red ring-paper" : "ring-line"}`} />
                  </button>
                );
              })}
            </div>
            <p className="mt-4 flex gap-2 text-[12.5px] text-ink-soft">
              <svg viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0 text-ink-soft" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="4" y="9" width="12" height="8" rx="2" /><path d="M7 9V6.5a3 3 0 016 0V9" /></svg>
              {c.payNote}
            </p>
          </Card>

          <div className="rounded-[26px] bg-paper p-5 sm:p-7 ring-1 ring-line">
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={terms} onChange={(e) => { setTerms(e.target.checked); setErrors((x) => ({ ...x, terms: false })); }} className="mt-0.5 size-5 accent-[var(--red)]" />
              <span className="text-[15px]">{c.terms}</span>
            </label>
            {err("terms")}
            <label className="mt-4 flex cursor-pointer items-center justify-between gap-3">
              <span className="text-[15px]">{c.reminders}</span>
              <button type="button" role="switch" aria-checked={remind} onClick={() => setRemind((r) => !r)} className={`relative h-7 w-12 rounded-full transition-colors ${remind ? "bg-red" : "bg-line"}`}>
                <span className={`absolute top-1 size-5 rounded-full bg-paper shadow transition-all ${remind ? "start-6" : "start-1"}`} />
              </button>
            </label>
          </div>
        </div>
      </div>

      {/* Mobile confirm bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-page/95 backdrop-blur-xl px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
        <div className="mb-2 truncate text-center text-[12.5px] text-ink-soft">{doc.name} · {when}</div>
        <button onClick={confirm} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-red text-[16px] font-medium text-paper">
          {c.confirm}
          <Arrow />
        </button>
      </div>
    </section>
  );
}
