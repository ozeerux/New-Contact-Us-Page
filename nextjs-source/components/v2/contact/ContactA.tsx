"use client";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { Reveal } from "../../ui";
import LiveBanner from "./LiveBanner";
import ImageHero from "./ImageHero";
import LeadForm from "./LeadForm";
import BranchMap from "./BranchMap";
import SectionTag from "./SectionTag";
import VisitPrep from "./VisitPrep";
import LiveFooter from "./LiveFooter";
import { Icon, PHONE, PHONE_SHOW, WA_SHOW } from "./shared";

/* Contact — Version A. Structure after curevanta.framer.website/contact,
   in Farabi's live-site type and colours (black text, red #C21C22, white page). */

export default function ContactA({ t, hero = "banner", standalone = false }: { t: Dict; hero?: "banner" | "image"; standalone?: boolean }) {
  const c = t.contact2.a.c3;
  const rtl = t.dir === "rtl";

  type Card = { icon: (c?: string) => React.ReactElement; t: string; d: string; v: string | null; href: string | null; ext?: boolean; hours?: string[] };
  const cards: Card[] = [
    { icon: Icon.phone, ...c.cards[0], v: PHONE_SHOW, href: `tel:${PHONE}` },
    { icon: Icon.wa, ...c.cards[1], v: WA_SHOW, href: "https://wa.me/966112027500", ext: true },
    { icon: Icon.pin, ...c.cards[2], v: c.allBranches, href: standalone ? `https://farabiclinics.com/${t.lang}/branches` : href(t.lang, "/branches") },
    { icon: Icon.cal, ...c.cards[3], v: null, href: null, hours: t.footer.hours },
  ];

  return (
    <div className="live-type contact-white text-black">
      {/* 1 · Top: offers banner (Version A) or photo hero (Version C) — both 340px tall on desktop */}
      <section className="mx-auto max-w-[1400px] px-3 sm:px-4 pt-3 sm:pt-4">
        {hero === "banner" ? <LiveBanner rtl={rtl} /> : <ImageHero t={t} />}
      </section>

      {/* 2 · Contact cards */}
      <section className="mx-auto max-w-[1200px] px-4 pt-8 sm:pt-10 grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((x, i) => {
          const inner = (
            <>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#c21c22] text-white transition-colors group-hover:bg-black">{x.icon("size-[18px]")}</span>
              <div className="min-w-0"><div className="sm:mt-10 text-[18px] sm:text-[19px] font-bold">{x.t}</div>
              {x.d && <p className="mt-1 sm:mt-1.5 text-[14px] leading-relaxed text-[#5b5b5b]">{x.d}</p>}
              {x.hours && <div className="mt-1.5 grid gap-0.5 text-[14px] text-[#5b5b5b]">{x.hours.map((h) => <span key={h}>{h}</span>)}</div>}
              {x.v && <div dir={i < 2 ? "ltr" : undefined} className={`mt-2 sm:mt-3 text-[15px] font-medium ${i < 2 ? "rtl:text-right" : "text-[#c21c22]"}`}>{x.v}</div>}
              </div>
            </>
          );
          return (
            <Reveal key={x.t} delay={i * 0.06} className="h-full">
              {x.href ? (
                <a href={x.href} target={x.ext ? "_blank" : undefined} rel="noreferrer" className="group flex h-full flex-row items-start gap-4 sm:flex-col sm:gap-0 rounded-[22px] bg-[#fdf2f2] p-5 sm:p-6 ring-1 ring-[#c21c22]/[0.06] hover:bg-[#fbe7e7] transition-colors">{inner}</a>
              ) : (
                <div className="group flex h-full flex-row items-start gap-4 sm:flex-col sm:gap-0 rounded-[22px] bg-[#fdf2f2] p-5 sm:p-6 ring-1 ring-[#c21c22]/[0.06]">{inner}</div>
              )}
            </Reveal>
          );
        })}
      </section>

      {/* 3 · Request appointment */}
      <section id="book" className="mx-auto max-w-[1200px] px-4 py-16 sm:py-24 grid gap-8 lg:grid-cols-12 lg:gap-12 scroll-mt-24">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionTag>{c.formPill}</SectionTag>
            <h2 className="mt-5 text-[clamp(32px,4vw,52px)] font-bold leading-[1.05]">{c.formTitle}</h2>
            <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-[#5b5b5b]">{c.formSub}</p>
            <ul className="mt-6 grid gap-2.5">
              {t.contact2.a.lead.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px]">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#c21c22] text-white">
                    <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-6.5" /></svg>
                  </span>{p}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#f4f4f4] p-4 text-[13.5px] leading-relaxed text-[#5b5b5b]">
              <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6.5" /><path d="M8 7v4M8 5v.01" strokeLinecap="round" /></svg>
              {c.note}
            </div>
          </div>
        </div>
        <div className="lg:col-span-7"><LeadForm t={t} /></div>
      </section>

      {/* 4 · Find us */}
      <BranchMap t={t} />

      {/* 5 · Before your visit */}
      <VisitPrep t={t} />
      <div className="h-20 sm:h-28" />

      {/* Live-site footer (replaces the V2 footer on this page) */}
      <LiveFooter t={t} standalone={standalone} />
    </div>
  );
}
