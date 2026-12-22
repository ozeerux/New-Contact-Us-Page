"use client";
import { useState } from "react";
import type { Dict } from "@/lib/i18n";
import { Arrow } from "../ui";

export default function ContactForm({ t }: { t: Dict }) {
  const p = t.pages.contact;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState(false);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return setErr(true);
    const text = `${name}${phone ? ` (${phone})` : ""}:\n${msg}`;
    window.open(`https://wa.me/966112027500?text=${encodeURIComponent(text)}`, "_blank");
  };
  const field = "mt-1.5 w-full rounded-2xl bg-cream px-4 text-[16px] ring-1 ring-line outline-none focus:ring-2 focus:ring-ink";
  return (
    <form onSubmit={send} className="rounded-[28px] bg-paper p-6 sm:p-8 ring-1 ring-line">
      <h2 className="font-display text-[30px]">{p.formTitle}</h2>
      <label className="mt-5 block"><span className="text-[13px] text-ink-soft">{p.name}</span><input value={name} onChange={(e) => { setName(e.target.value); setErr(false); }} autoComplete="name" className={`${field} h-12`} /></label>
      <label className="mt-4 block"><span className="text-[13px] text-ink-soft">{p.phoneField}</span><input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" dir="ltr" autoComplete="tel" className={`${field} h-12 rtl:text-right`} /></label>
      <label className="mt-4 block"><span className="text-[13px] text-ink-soft">{p.message}</span><textarea value={msg} onChange={(e) => { setMsg(e.target.value); setErr(false); }} rows={5} className={`${field} py-3`} /></label>
      {err && <p className="mt-3 text-[14px] text-red">{p.required}</p>}
      <button type="submit" className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-red text-[15px] text-paper hover:bg-red-deep transition-colors">{p.send}<Arrow /></button>
    </form>
  );
}
