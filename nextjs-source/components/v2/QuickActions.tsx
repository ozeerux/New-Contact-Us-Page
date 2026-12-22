"use client";
import { motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { Arrow, ease } from "../ui";

const icons = [
  <><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></>,
  <><circle cx="12" cy="7.5" r="3.5" /><path d="M5 20.5c0-4 3.1-7 7-7s7 3 7 7" /></>,
  <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0C18.5 15.4 12 21 12 21z" /><circle cx="12" cy="10" r="2.4" /></>,
  <path d="M4 20l1.3-4A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z" />,
];

export default function QuickActions({ t }: { t: Dict }) {
  return (
    <section className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 pt-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {t.v2.quick.map((q, i) => (
          <motion.a
            key={q.t}
            href={href(t.lang, q.href)}
            target={q.href.startsWith("http") ? "_blank" : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className={`group flex flex-col justify-between gap-6 rounded-[24px] p-5 sm:p-6 ring-1 transition-colors ${i === 0 ? "bg-ink text-paper ring-ink" : "bg-paper ring-line hover:ring-ink/30"}`}
          >
            <div className="flex items-start justify-between">
              <span className={`grid size-11 place-items-center rounded-2xl ${i === 0 ? "bg-red" : "bg-red-soft text-red"}`}>
                <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{icons[i]}</svg>
              </span>
              <Arrow className="size-4 opacity-40 transition-all group-hover:opacity-100 group-hover:-rotate-45 rtl:group-hover:rotate-45" />
            </div>
            <div>
              <div className="font-display text-[18px] sm:text-[20px] leading-tight">{q.t}</div>
              <div className={`mt-1 text-[13px] ${i === 0 ? "text-paper/60" : "text-ink-soft"}`}>{q.d}</div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
