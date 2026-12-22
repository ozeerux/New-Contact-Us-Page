"use client";
import { motion } from "motion/react";
import { ease } from "../ui";

export default function Chips({ items, value, onChange, id }: { items: string[]; value: number; onChange: (i: number) => void; id: string }) {
  return (
    <div className="no-scrollbar -mx-5 sm:mx-0 flex gap-2 overflow-x-auto px-5 sm:px-0">
      {items.map((label, i) => (
        <button key={label} onClick={() => onChange(i)} className={`relative shrink-0 rounded-full px-4 py-2.5 text-[14px] ring-1 transition-colors ${value === i ? "text-paper ring-ink" : "ring-line text-ink-soft hover:text-ink hover:ring-ink/30"}`}>
          {value === i && <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.45, ease }} />}
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  );
}
