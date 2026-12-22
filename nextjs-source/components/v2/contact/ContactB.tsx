"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { img, photos } from "@/lib/images";
import { Emph, ease } from "../../ui";
import LiveBanner from "./LiveBanner";
import StatusPill from "./StatusPill";
import VersionSwitch from "./VersionSwitch";
import { openHourFor, riyadhNow } from "./useOpenStatus";
import { CopyBtn, EMAIL, Icon, PHONE, PHONE_SHOW, SA_MOBILE, WA_SHOW, waUrl } from "./shared";

type Step = "topic" | "city" | "name" | "phone" | "msg" | "summary" | "done";
type Msg = { from: "bot" | "me"; text: string };

export default function ContactB({ t }: { t: Dict }) {
  const c = t.contact2;
  const b = c.b;
  const rtl = t.dir === "rtl";

  /* ── chat state ── */
  const [log, setLog] = useState<Msg[]>([]);
  const [step, setStep] = useState<Step>("topic");
  const [typing, setTyping] = useState(true);
  const [data, setData] = useState({ topic: "", city: "", name: "", phone: "", msg: "" });
  const [input, setInput] = useState("");
  const [err, setErr] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const bot = (lines: string[], next: Step) => {
    setTyping(true);
    lines.forEach((text, k) => {
      timers.current.push(window.setTimeout(() => {
        setLog((l) => [...l, { from: "bot", text }]);
        if (k === lines.length - 1) { setTyping(false); setStep(next); }
      }, 650 * (k + 1)));
    });
  };
  const start = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setLog([]); setData({ topic: "", city: "", name: "", phone: "", msg: "" }); setInput(""); setErr("");
    bot([b.hello, b.ask], "topic");
  };
  useEffect(() => { start(); return () => timers.current.forEach(clearTimeout); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const el = scroller.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [log, typing, step]);

  const answer = (text: string, patch: Partial<typeof data>, nextLines: string[], next: Step) => {
    setLog((l) => [...l, { from: "me", text }]);
    setData((d) => ({ ...d, ...patch }));
    setInput(""); setErr("");
    setStep("done"); // hide controls while bot types
    bot(nextLines, next);
  };

  const submitText = (e: React.FormEvent) => {
    e.preventDefault();
    const v = input.trim();
    if (step === "name") { if (!v) return; answer(v, { name: v }, [b.askPhone], "phone"); }
    else if (step === "phone") {
      const n = v.replace(/[\s-]/g, "");
      if (!SA_MOBILE.test(n)) return setErr(b.phoneErr);
      answer(v, { phone: n }, [b.askMsg], "msg");
    } else if (step === "msg") { if (!v) return; answer(v, { msg: v }, [b.summary], "summary"); }
  };

  const text = (extra = "") =>
    `${data.topic} · ${data.city}\n${data.name} (${data.phone})${data.msg ? `\n\n${data.msg}` : ""}${extra ? `\n\n${extra}` : ""}`;
  const finish = (extra = "") => {
    window.open(waUrl(text(extra)), "_blank");
    setLog((l) => [...l, { from: "bot", text: b.done }]);
    setStep("done");
  };

  const quick = "rounded-full bg-paper px-4 py-2 text-[14.5px] text-red ring-1 ring-red/30 hover:bg-red hover:text-paper transition-colors";

  /* ── hours chart ── */
  const [now, setNow] = useState<{ dayIndex: number; hour: number } | null>(null);
  useEffect(() => { const f = () => setNow(riyadhNow()); f(); const id = setInterval(f, 60_000); return () => clearInterval(id); }, []);

  const rows = [
    { k: "phone", label: b.rows.phone, v: PHONE_SHOW, copy: PHONE, href: `tel:${PHONE}`, icon: Icon.phone },
    { k: "wa", label: b.rows.whatsapp, v: WA_SHOW, copy: WA_SHOW, href: "https://wa.me/966112027500", icon: Icon.wa },
    { k: "mail", label: b.rows.email, v: EMAIL, copy: EMAIL, href: `mailto:${EMAIL}`, icon: Icon.mail },
  ];

  return (
    <div className="live-type">
      <section className="mx-auto max-w-[1400px] px-4 sm:px-5 lg:px-6 pt-4 sm:pt-6">
        <LiveBanner rtl={rtl} />
      </section>

      <section className="mx-auto max-w-[1400px] px-5 lg:px-6 pt-10 sm:pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13px] uppercase tracking-[0.08em] text-red font-medium">{b.kicker}</span>
          <VersionSwitch t={t} active={1} />
        </div>
        <h1 className="font-display mt-3 text-[clamp(38px,6vw,84px)] leading-[1]"><Emph text={b.title} /></h1>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 lg:px-6 py-10 sm:py-14 grid gap-6 lg:grid-cols-12 items-start">
        {/* Chat */}
        <div className="lg:col-span-7 overflow-hidden rounded-[28px] bg-paper ring-1 ring-line shadow-[0_30px_70px_-40px_rgb(0_0_0/0.35)]">
          <div className="flex items-center justify-between gap-3 bg-red px-5 py-4 text-paper">
            <div className="flex items-center gap-3 min-w-0">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo-mark.png" alt="" className="size-7 object-contain" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-[18px] leading-tight truncate">{t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}</div>
                <div className="text-[12.5px] text-paper/75">{c.status.riyadh}</div>
              </div>
            </div>
            <button type="button" onClick={start} className="shrink-0 rounded-full px-3 py-1.5 text-[13px] ring-1 ring-paper/35 hover:bg-paper/10">{b.restart}</button>
          </div>

          <div ref={scroller} className="h-[460px] sm:h-[520px] overflow-y-auto overscroll-contain bg-[#f6f6f6] px-4 sm:px-6 py-5 [background-image:radial-gradient(rgb(0_0_0/0.045)_1px,transparent_1.2px)] [background-size:14px_14px]">
            <div className="flex flex-col gap-2.5">
              <AnimatePresence initial={false}>
                {log.map((m, k) => (
                  <motion.div key={k} initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.35, ease }}
                    className={`max-w-[85%] whitespace-pre-line rounded-[20px] px-4 py-2.5 text-[15.5px] leading-relaxed ${m.from === "bot" ? "self-start rounded-ss-md bg-paper ring-1 ring-line" : "self-end rounded-se-md bg-red text-paper"}`}>
                    {m.text}
                  </motion.div>
                ))}
              </AnimatePresence>

              {typing && (
                <div className="self-start flex items-center gap-1 rounded-[20px] rounded-ss-md bg-paper px-4 py-3.5 ring-1 ring-line" aria-label={b.typing}>
                  <span className="typing-dot size-1.5 rounded-full bg-ink-soft" /><span className="typing-dot size-1.5 rounded-full bg-ink-soft" /><span className="typing-dot size-1.5 rounded-full bg-ink-soft" />
                </div>
              )}

              {!typing && step === "topic" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 flex flex-wrap gap-2">
                  {b.topics.map((x) => <button key={x} type="button" className={quick} onClick={() => answer(x, { topic: x }, [b.askCity], "city")}>{x}</button>)}
                </motion.div>
              )}
              {!typing && step === "city" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 flex flex-wrap gap-2">
                  {t.branches.cities.map((x) => <button key={x.name} type="button" className={quick} onClick={() => answer(x.name, { city: x.name }, [b.askName], "name")}>{x.name}</button>)}
                </motion.div>
              )}
              {!typing && step === "msg" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1">
                  <button type="button" className={quick} onClick={() => answer(b.skip, { msg: "" }, [b.summary], "summary")}>{b.skip}</button>
                </motion.div>
              )}
              {!typing && step === "summary" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="self-start w-full max-w-[420px] rounded-[22px] bg-paper p-4 ring-1 ring-line">
                  <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[14.5px]">
                    {[[b.topicLabel, data.topic], [b.cityLabel, data.city], [b.nameLabel, data.name], [b.phoneLabel, data.phone], ...(data.msg ? [[b.msgLabel, data.msg]] : [])].map(([k, v]) => (
                      <div key={k} className="contents"><dt className="text-ink-soft">{k}</dt><dd className="font-medium break-words" dir={k === b.phoneLabel ? "ltr" : undefined} style={k === b.phoneLabel && rtl ? { textAlign: "right" } : undefined}>{v}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-4 grid gap-2">
                    <button type="button" onClick={() => finish()} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-red text-[15px] text-paper hover:bg-red-deep transition-colors">{Icon.wa("size-[18px]")}{b.sendWa}</button>
                    <button type="button" onClick={() => finish(b.callbackText)} className="flex h-11 items-center justify-center gap-2 rounded-xl text-[15px] ring-1 ring-line hover:ring-ink transition-shadow">{Icon.phone("size-[18px]")}{b.callback}</button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Composer */}
          <form onSubmit={submitText} className="border-t border-line bg-paper p-3">
            {err && <p className="px-2 pb-2 text-[13px] text-red">{err}</p>}
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => { setInput(e.target.value); setErr(""); }}
                disabled={typing || !["name", "phone", "msg"].includes(step)}
                type={step === "phone" ? "tel" : "text"}
                inputMode={step === "phone" ? "tel" : undefined}
                dir={step === "phone" ? "ltr" : undefined}
                placeholder={step === "name" ? b.namePh : step === "phone" ? b.phonePh : b.msgPh}
                className={`h-12 w-full min-w-0 rounded-full bg-[#f2f2f2] px-5 text-[16px] outline-none focus:ring-2 focus:ring-red disabled:opacity-50 ${step === "phone" && rtl ? "text-right" : ""}`}
              />
              <button type="submit" aria-label={b.send} disabled={typing || !input.trim()} className="grid size-12 shrink-0 place-items-center rounded-full bg-red text-paper disabled:opacity-40 transition-opacity">
                <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="currentColor"><path d="M3.4 20.4l17.4-7.5a1 1 0 000-1.8L3.4 3.6a1 1 0 00-1.4 1.1L3.7 11 13 12l-9.3 1-1.7 6.3a1 1 0 001.4 1.1z" /></svg>
              </button>
            </div>
          </form>
        </div>

        {/* Side column */}
        <div className="lg:col-span-5 grid gap-6">
          <div className="rounded-[28px] bg-paper p-2 ring-1 ring-line">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-3 pb-2">
              <h2 className="font-display text-[20px] whitespace-nowrap">{b.otherTitle}</h2>
              <div className="[&>span]:whitespace-nowrap"><StatusPill t={t} /></div>
            </div>
            {rows.map((r) => (
              <a key={r.k} href={r.href} target={r.k === "wa" ? "_blank" : undefined} rel="noreferrer"
                className="group flex items-center gap-4 rounded-[20px] p-4 hover:bg-[#f6f6f6] transition-colors">
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-colors ${r.k === "wa" ? "bg-[#22b35e] text-paper" : "bg-red/10 text-red group-hover:bg-red group-hover:text-paper"}`}>{r.icon()}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] text-ink-soft">{r.label}</div>
                  <div dir="ltr" className={`font-display rtl:text-right ${r.k === "mail" ? "text-[16px] sm:text-[17px] break-all" : "text-[19px] sm:text-[21px] truncate"}`}>{r.v}</div>
                </div>
                <CopyBtn value={r.copy} label={b.copy} done={b.copied} className="shrink-0 max-sm:[&>span]:hidden" />
              </a>
            ))}
          </div>

          {/* Weekly hours */}
          <div className="rounded-[28px] bg-ink p-6 text-paper">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-[20px]">{b.hoursTitle}</h2>
              <span className="flex items-center gap-1.5 text-[12.5px] text-paper/55"><span className="inline-block h-3 w-[3px] rounded bg-paper" />{b.now} · {c.status.riyadh}</span>
            </div>
            <div className="mt-5 grid gap-2.5" dir="ltr">
              {b.days.map((d, k) => {
                const o = openHourFor(k);
                const today = now?.dayIndex === k;
                return (
                  <div key={d} className="grid grid-cols-[76px_1fr] items-center gap-3">
                    <span dir={t.dir} className={`text-[13.5px] ${today ? "text-paper font-medium" : "text-paper/60"}`}>{d}{today && <span className="ms-1.5 inline-block size-1.5 rounded-full bg-red align-middle" />}</span>
                    <div className="relative h-6 rounded-full bg-paper/8">
                      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: k * 0.05 }}
                        style={{ left: `${(o / 24) * 100}%`, right: 0, transformOrigin: "left" }}
                        className={`absolute inset-y-0 rounded-full ${today ? "bg-red" : "bg-paper/20"}`} />
                      {today && now && (
                        <span title={b.now} style={{ left: `${(now.hour / 24) * 100}%` }} className="absolute inset-y-[-3px] w-[3px] -translate-x-1/2 rounded bg-paper shadow-[0_0_0_2px_rgb(0_0_0/0.6)]" />
                      )}
                    </div>
                  </div>
                );
              })}
              <div className="grid grid-cols-[76px_1fr] gap-3 text-[11px] text-paper/45">
                <span />
                <div className="flex justify-between"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
              </div>
            </div>
          </div>

          <div className="relative h-[200px] overflow-hidden rounded-[28px] bg-sand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(photos.clinic, 900)} alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 text-[14px] text-paper">{b.photoNote}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
