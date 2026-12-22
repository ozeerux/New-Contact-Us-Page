"use client";
import { useState } from "react";

export const PHONE = "0112027500";
export const PHONE_SHOW = "011 202 7500";
export const WA = "966112027500";
export const WA_SHOW = "+966 11 202 7500";
export const EMAIL = "info@farabiclinics.com";
export const EN_CITIES = ["Riyadh", "Madinah", "Dammam"];
export const SA_MOBILE = /^(05\d{8}|\+?9665\d{8})$/;

export const mapsUrl = (branch: string, city: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Farabi Clinics ${branch} ${city}`)}`;
export const waUrl = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

export function CopyBtn({ value, label, done, className = "" }: { value: string; label: string; done: string; className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async (e) => {
        e.preventDefault(); e.stopPropagation();
        try { await navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1600); } catch {}
      }}
      className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12.5px] ring-1 transition-colors ${ok ? "bg-[#22b35e] text-paper ring-transparent" : "ring-line hover:bg-cream"} ${className}`}
    >
      {ok ? (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 8.5l3 3 7-7" /></svg>
      ) : (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="5" y="5" width="8" height="8" rx="2" /><path d="M3 10.5V4a1 1 0 011-1h6.5" /></svg>
      )}
      <span>{ok ? done : label}</span>
    </button>
  );
}

/* Small line icons */
export const Icon = {
  wa: (c = "size-5") => (<svg viewBox="0 0 24 24" className={c} fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.7-.4z"/></svg>),
  phone: (c = "size-5") => (<svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h3l1.5 4-2 1.3a11 11 0 006.2 6.2L15 13.5l4 1.5v3a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/></svg>),
  mail: (c = "size-5") => (<svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>),
  cal: (c = "size-5") => (<svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17M8 14h3"/></svg>),
  pin: (c = "size-5") => (<svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>),
};
