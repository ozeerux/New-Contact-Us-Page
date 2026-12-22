"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import type { Dict, Locale } from "@/lib/i18n";
import { href } from "@/lib/href";
import Logo from "./Logo";
import { Arrow, ease } from "./ui";

export default function Header({ t, locale }: { t: Dict; locale: Locale }) {
  const { scrollY, scrollYProgress } = useScroll();
  const pathname = usePathname() || "";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 700 && y > prev && !open);
  });

  const other = locale === "en" ? "ar" : "en";
  const rest = pathname.replace(/^(\/v2)?\/(en|ar)/, "") || "/";
  const isActive = (p: string) => pathname.replace(/\/$/, "").endsWith(p);

  return (
    <>
      <div className="hidden md:block border-b border-line text-[12.5px] text-ink-soft">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 lg:px-10 py-2.5">
          <div className="flex gap-6">
            <a href={`tel:${t.utility.phone.replace(/\s/g, "")}`} className="hover:text-red transition-colors" dir="ltr">{t.utility.phone}</a>
            <a href={`mailto:${t.utility.email}`} className="hover:text-red transition-colors">{t.utility.email}</a>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-red animate-pulse" />
            {t.utility.hours}
          </div>
        </div>
      </div>

      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease }}
        className={`sticky top-0 z-50 transition-[background,box-shadow] duration-500 pt-[env(safe-area-inset-top)] ${
          scrolled || open ? "bg-page/85 backdrop-blur-xl shadow-[0_1px_0_var(--line)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-6 lg:px-10 h-[64px] sm:h-[76px]">
          <a href={href(locale, "/")} aria-label="Farabi Clinics home" onClick={() => setOpen(false)}>
            <Logo locale={locale} />
          </a>

          <nav className="hidden lg:flex items-center gap-1 text-[14.5px]">
            {t.nav.map((n) => (
              <a key={n.href} href={href(locale, n.href)} className={`group relative px-4 py-2 whitespace-nowrap transition-colors ${isActive(n.href) ? "text-ink" : "text-ink-soft hover:text-ink"}`}>
                {n.label}
                <span className={`absolute inset-x-4 bottom-1 h-px origin-left rtl:origin-right bg-red transition-transform duration-500 ease-[var(--ease-out-expo)] ${isActive(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </a>
            ))}
            <a href={href(locale, "/contact")} className={`px-4 py-2 whitespace-nowrap transition-colors ${isActive("/contact") ? "text-ink" : "text-ink-soft hover:text-ink"}`}>
              {t.more[0].label}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a href={href(other, rest)} className="inline-flex h-10 items-center rounded-full border border-line px-3.5 sm:px-4 text-[14px] hover:border-ink transition-colors">
              <span className="sm:hidden">{locale === "en" ? "ع" : "EN"}</span>
              <span className="hidden sm:inline">{t.switchLabel}</span>
            </a>
            <a href={href(locale, "/book")} className="group hidden sm:inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-red px-5 text-[14px] font-medium text-paper hover:bg-red-deep transition-colors">
              {t.book}
              <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </a>
            <button onClick={() => setOpen((o) => !o)} className="lg:hidden grid size-10 place-items-center rounded-full border border-line" aria-label="Menu" aria-expanded={open}>
              <span className="relative block h-3 w-4">
                <span className={`absolute inset-x-0 top-0 h-[1.5px] bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-ink transition-transform ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>

        <motion.span style={{ scaleX: scrollYProgress }} className="absolute bottom-0 inset-x-0 h-[2px] origin-left rtl:origin-right bg-red" />

        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="lg:hidden overflow-y-auto max-h-[calc(100svh-64px)] border-t border-line bg-page">
              <div className="px-5 py-6 pb-28 flex flex-col">
                {[...t.nav, ...t.more].map((n, i) => (
                  <motion.div key={n.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.5, ease }}>
                    <a href={href(locale, n.href)} onClick={() => setOpen(false)} className={`flex items-center justify-between font-display text-[28px] py-2.5 border-b border-line ${isActive(n.href) ? "text-red" : ""}`}>
                      {n.label}
                      <Arrow className="size-4 text-ink-soft" />
                    </a>
                  </motion.div>
                ))}
                <div className="mt-8 grid grid-cols-2 gap-2">
                  <a href="https://wa.me/966112027500" className="flex h-12 items-center justify-center rounded-2xl bg-ink text-[15px] text-paper">WhatsApp</a>
                  <a href="tel:0112027500" className="flex h-12 items-center justify-center rounded-2xl border border-line text-[15px]" dir="ltr">011 202 7500</a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
