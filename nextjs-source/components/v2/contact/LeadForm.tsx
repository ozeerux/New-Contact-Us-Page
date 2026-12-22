"use client";
import { useEffect, useState } from "react";
import type { Dict } from "@/lib/i18n";

/* Campaign booking form — the 4 fields the client asked for:
   Name, Region, Service, Mobile. Campaign / ad name / source come from the ad link
   (utm_campaign, utm_content, utm_source, ttclid, ScCid) and go to the Google Sheet with each lead.
   Set NEXT_PUBLIC_LEADS_ENDPOINT to the Google Apps Script web-app URL (see apps-script/leads.gs). */
const ENDPOINT = process.env.NEXT_PUBLIC_LEADS_ENDPOINT || "";
const MOBILE = /^5\d{8}$/;
const EN_REGIONS = ["Riyadh", "Madinah", "Dammam", "Khamis Mushait"];

type Track = { campaign: string; ad: string; source: string };
function readTracking(): Track {
  try {
    const q = new URLSearchParams(window.location.search);
    const saved = JSON.parse(sessionStorage.getItem("farabi-utm") || "null") as Track | null;
    const source = q.get("utm_source") || (q.get("ttclid") ? "tiktok" : q.get("ScCid") ? "snapchat" : "") ;
    const t: Track = {
      campaign: q.get("utm_campaign") || "",
      ad: q.get("utm_content") || q.get("ad") || "",
      source,
    };
    if (t.campaign || t.ad || t.source) { sessionStorage.setItem("farabi-utm", JSON.stringify(t)); return t; }
    return saved || { campaign: "", ad: "", source: "website" };
  } catch { return { campaign: "", ad: "", source: "website" }; }
}

export default function LeadForm({ t, variant = "panel" }: { t: Dict; variant?: "panel" | "card" }) {
  const field = variant === "card" ? "bg-[#f5f5f5]" : "bg-white";
  const f = t.contact2.a.lead;
  const [name, setName] = useState("");
  const [region, setRegion] = useState(0);
  const [service, setService] = useState("");
  const [phone, setPhone] = useState("");
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [track, setTrack] = useState<Track>({ campaign: "", ad: "", source: "website" });
  useEffect(() => setTrack(readTracking()), []);

  const digits = phone.replace(/\D/g, "").replace(/^(966|0)/, "");
  const errs = { name: !name.trim(), service: !service, phone: !MOBILE.test(digits) };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (errs.name || errs.service || errs.phone) return;
    setState("sending");
    const lead = {
      date: new Date().toLocaleString("en-GB", { timeZone: "Asia/Riyadh" }),
      campaign: track.campaign, ad: track.ad, source: track.source,
      name: name.trim(), region: EN_REGIONS[region],
      service: t.lang === "ar" ? service : service, phone: `+966${digits}`,
      page: window.location.pathname, lang: t.lang,
    };
    try {
      if (ENDPOINT) await fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(lead) });
      else console.info("[lead preview]", lead);
    } catch {}
    setState("done");
  };

  const c3 = t.contact2.a.c3;
  const label = "mb-2 block text-[14px] font-medium text-black";
  const star = <span className="text-[#ea5454]"> *</span>;
  const box = (bad: boolean) => `h-12 w-full rounded-xl border ${field} px-4 text-[15px] text-black outline-none transition-colors focus:border-[#c21c22] ${bad ? "border-[#ea5454]" : "border-transparent"}`;
  const err = (show: boolean, text: string) => show ? <p className="mt-1.5 text-[12.5px] text-[#ea5454]">{text}</p> : null;
  const panel = variant === "card" ? "rounded-[24px] bg-white text-black p-5 sm:p-8 shadow-[0_40px_90px_-40px_rgb(0_0_0/0.45)]" : "rounded-[24px] bg-[#f4f4f4] p-5 sm:p-8";
  const Step = ({ n, children }: { n: number; children: React.ReactNode }) => (
    <div className="mb-4 flex items-center gap-3">
      <span className="grid size-7 place-items-center rounded-full bg-black text-[13px] font-bold text-white">{t.lang === "ar" ? ["١", "٢"][n - 1] : n}</span>
      <span className="text-[15px] font-bold">{children}</span>
      <span className="h-px flex-1 bg-black/10" />
    </div>
  );

  if (state === "done")
    return (
      <div className={`${panel} text-center py-12`}>
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#c21c22] text-white">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <h3 className="mt-5 text-[22px] font-bold">{f.doneTitle}</h3>
        <p className="mx-auto mt-2 max-w-[36ch] text-[15px] text-[#5b5b5b]">{f.doneText}</p>
        {!ENDPOINT && <p className="mx-auto mt-4 max-w-[40ch] rounded-xl bg-[#fff6e5] px-3 py-2 text-[12.5px] text-[#8a5a00]">{f.notConnected}</p>}
        <button type="button" onClick={() => { setState("idle"); setTried(false); setName(""); setService(""); setPhone(""); }}
          className={`mt-6 inline-flex h-12 items-center rounded-full ${variant === "card" ? "bg-[#f5f5f5]" : "bg-white"} px-6 text-[14.5px] hover:bg-black hover:text-white transition-colors`}>{f.again}</button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className={panel}>
      <Step n={1}>{c3.step1}</Step>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{f.name}{star}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder={f.namePh} className={box(tried && errs.name)} />
          {err(tried && errs.name, f.nameErr)}
        </label>
        <label className="block">
          <span className={label}>{f.phone}{star}</span>
          <div dir="ltr" className={`flex h-12 items-center rounded-xl border ${field} focus-within:border-[#c21c22] ${tried && errs.phone ? "border-[#ea5454]" : "border-transparent"}`}>
            <span className="flex h-full shrink-0 items-center gap-1.5 whitespace-nowrap border-e border-black/10 px-3 text-[15px]">🇸🇦 +966</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="5X XXX XXXX" className="h-full w-full min-w-0 bg-transparent px-3 text-[16px] outline-none" />
          </div>
          {err(tried && errs.phone, f.phoneErr)}
        </label>
      </div>

      <div className="mt-7"><Step n={2}>{c3.step2}</Step></div>
      <span className={label}>{f.region}{star}</span>
      <div className="flex flex-wrap gap-2">
        {f.regions.map((r, k) => (
          <button key={r} type="button" onClick={() => setRegion(k)} aria-pressed={region === k}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-[14.5px] transition-colors ${region === k ? "bg-[#c21c22] text-white" : `${field} text-black hover:bg-black/5`}`}>
            {region === k && <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-6.5" /></svg>}
            {r}
          </button>
        ))}
      </div>

      <label className="mt-5 block">
        <span className={label}>{f.service}{star}</span>
        <div className="relative">
          <select value={service} onChange={(e) => setService(e.target.value)} className={`${box(tried && errs.service)} appearance-none pe-10 ${service ? "" : "text-[#9ca3af]"}`}>
            <option value="" disabled>{f.servicePh}</option>
            {f.services.map((s) => <option key={s} value={s} className="text-black">{s}</option>)}
          </select>
          <svg viewBox="0 0 16 16" className="pointer-events-none absolute end-4 top-1/2 size-3 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6l5 5 5-5" /></svg>
        </div>
        {err(tried && errs.service, f.serviceErr)}
      </label>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#c21c22] ps-6 pe-1.5 text-[15px] text-white hover:bg-black disabled:opacity-70 transition-colors">
          {state === "sending" ? f.sending : f.submit}
          <span className="grid size-9 place-items-center rounded-full bg-white text-[#c21c22] transition-transform group-hover:rotate-90 group-hover:text-black">
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
          </span>
        </button>
        <p className="flex items-center gap-1.5 text-[12.5px] text-[#6b7280]">
          <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 015 0v2" /></svg>
          {f.safe}
        </p>
      </div>
    </form>
  );
}
