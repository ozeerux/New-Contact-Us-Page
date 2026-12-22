"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { ease } from "./ui";

/* Thumb-reach action bar for phones: appears after the hero, hides at the very bottom. */
export default function MobileBar({ t }: { t: Dict }) {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 140;
    setShow(y > 560 && !nearEnd);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "120%" }}
          animate={{ y: "0%" }}
          exit={{ y: "120%" }}
          transition={{ duration: 0.5, ease }}
          className="lg:hidden fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-50 flex items-center gap-2 rounded-[22px] bg-ink/92 p-2 text-paper shadow-[0_20px_40px_-12px_rgb(0_0_0/0.5)] backdrop-blur-xl"
        >
          <a href="#book" className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-red text-[15px] font-medium">
            <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <rect x="3" y="4" width="14" height="13" rx="2.5" /><path d="M3 8h14M7 2.5v3M13 2.5v3" />
            </svg>
            {t.mobile.book}
          </a>
          <a href="https://wa.me/966112027500" aria-label={t.mobile.whatsapp} className="grid h-12 w-12 place-items-center rounded-2xl bg-paper/10">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
              <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
            </svg>
          </a>
          <a href="tel:0112027500" aria-label={t.mobile.call} className="grid h-12 w-12 place-items-center rounded-2xl bg-paper/10">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
