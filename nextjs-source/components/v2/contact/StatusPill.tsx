"use client";
import type { Dict } from "@/lib/i18n";
import { formatHour, useOpenStatus } from "./useOpenStatus";

export default function StatusPill({ t, dark = false }: { t: Dict; dark?: boolean }) {
  const st = t.contact2.status;
  const s = useOpenStatus();
  const ar = t.lang === "ar";
  const num = new Intl.NumberFormat(ar ? "ar-SA" : "en-US");
  if (!s) return <span className={`inline-block h-9 w-48 rounded-full ${dark ? "bg-paper/10" : "bg-cream"}`} />;
  const left = `${num.format(Math.floor(s.minsLeft / 60))}${st.h} ${num.format(s.minsLeft % 60)}${st.m}`;
  return (
    <span className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[14px] ring-1 ${dark ? "bg-paper/10 ring-paper/15 text-paper" : "bg-paper ring-line"}`}>
      <span className="relative flex size-2.5">
        {s.open && <span className="absolute inset-0 animate-ping rounded-full bg-[#22b35e]/70" />}
        <span className={`relative size-2.5 rounded-full ${s.open ? "bg-[#22b35e]" : "bg-red"}`} />
      </span>
      <span className="font-medium">{s.open ? st.open : st.closed}</span>
      <span className={dark ? "text-paper/60" : "text-ink-soft"}>
        · {s.open ? st.closesIn.replace("{t}", left) : st.opensAt.replace("{t}", formatHour(s.opensAt, ar))}
      </span>
    </span>
  );
}
