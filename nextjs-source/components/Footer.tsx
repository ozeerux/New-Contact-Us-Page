"use client";
import { motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";

const routes = ["/specialities", "/doctors", "/branches", "/offers", "/about", "#", "#"];
import Logo from "./Logo";
import { ease } from "./ui";

const socials = ["Instagram", "Snapchat", "TikTok", "X", "YouTube", "Facebook"];

export default function Footer({ t }: { t: Dict }) {
  const f = t.footer;
  const locale = t.dir === "rtl" ? "ar" : "en";
  return (
    <footer className="relative bg-ink text-paper mt-10 overflow-hidden pb-24 lg:pb-0">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 khatam-light opacity-[0.05] [mask-image:linear-gradient(#000,transparent)]" />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pt-16 lg:pt-28">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo light locale={locale} />
            <p className="mt-6 max-w-[300px] text-[15px] text-paper/60 leading-relaxed">{f.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a key={s} href="#" className="rounded-full border border-paper/15 px-3.5 py-1.5 text-[13px] text-paper/70 hover:bg-red hover:border-red hover:text-paper transition-colors">{s}</a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-[13px] uppercase tracking-[0.08em] text-paper/40">{f.explore}</h4>
            <ul className="mt-5 grid grid-cols-2 lg:grid-cols-1 gap-y-2.5">
              {f.links.map((l, i) => (
                <li key={l}><a href={href(t.lang, routes[i])} className="text-[15px] text-paper/80 hover:text-red transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-[13px] uppercase tracking-[0.08em] text-paper/40">{f.hoursTitle}</h4>
            <ul className="mt-5 space-y-2.5 text-[15px] text-paper/80">
              {f.hours.map((h) => (<li key={h}>{h}</li>))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-[13px] uppercase tracking-[0.08em] text-paper/40">{f.contact}</h4>
            <ul className="mt-5 space-y-2.5 text-[15px] text-paper/80">
              <li><a href="tel:0112027500" dir="ltr" className="hover:text-red transition-colors">011 202 7500</a></li>
              <li><a href="mailto:info@farabiclinics.com" className="hover:text-red transition-colors break-all">info@farabiclinics.com</a></li>
              <li><a href="https://wa.me/966112027500" className="hover:text-red transition-colors">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col md:flex-row justify-between gap-4 border-t border-paper/10 py-6 text-[13px] text-paper/45">
          <span>{f.rights}</span>
          <span>{f.reg}</span>
          <span className="flex gap-5">{f.legal.map((l) => (<a key={l} href="#" className="hover:text-paper transition-colors">{l}</a>))}</span>
        </div>
      </div>
      <motion.div initial={{ y: "40%" }} whileInView={{ y: "0%" }} viewport={{ once: true }} transition={{ duration: 1.4, ease }} className="font-display select-none text-center leading-[0.78] text-[clamp(110px,24vw,380px)] tracking-[-0.05em] font-light text-paper/[0.06] -mb-[0.12em]" aria-hidden>
        {locale === "ar" ? "الفارابي" : "Farabi"}
      </motion.div>
    </footer>
  );
}
