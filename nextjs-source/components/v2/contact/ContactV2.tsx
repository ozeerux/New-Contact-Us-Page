"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { ease } from "../../ui";
import ImageHero from "./ImageHero";
import LeadForm from "./LeadForm";
import ContactCards from "./ContactCards";
import { img, photos } from "@/lib/images";
import LiveFooter from "./LiveFooter";
import SectionTag from "./SectionTag";
import { Icon, PHONE, PHONE_SHOW, WA_SHOW, mapsUrl } from "./shared";

/* Contact — Version 2: photo hero + a different structure, same content as Version 1. */
const EN = ["Riyadh", "Madinah", "Dammam", "Khamis Mushait"];

export default function ContactV2({ t, standalone = false, formTop = false }: { t: Dict; standalone?: boolean; formTop?: boolean }) {
  const c = t.contact2.a.c3;
  const lead = t.contact2.a.lead;
  const ar = t.lang === "ar";
  const nf = (n: number) => (ar ? new Intl.NumberFormat("ar-SA").format(n) : String(n));
  const two = (k: number) => (ar ? ["٠١", "٠٢", "٠٣", "٠٤"][k] : `0${k + 1}`);
  const branchesHref = standalone ? `https://farabiclinics.com/${t.lang}/branches` : `/${t.lang}/branches/`;

  const cities = [0, 1, 2, 3].map((k) => ({
    name: t.branches.cities[k]?.name ?? lead.regions[k],
    list: t.branches.cities[k]?.list ?? [lead.regions[k]],
  }));
  const [city, setCity] = useState(0);
  const [branch, setBranch] = useState(0);
  const [faq, setFaq] = useState(0);
  const cur = cities[city];
  const b = cur.list[branch] ?? cur.list[0];
  const q = `Farabi Clinics ${b} ${EN[city]}`;

  const strip = [
    { icon: Icon.phone, t: c.cards[0].t, v: PHONE_SHOW, href: `tel:${PHONE}`, ltr: true },
    { icon: Icon.wa, t: c.cards[1].t, v: WA_SHOW, href: "https://wa.me/966112027500", ltr: true, ext: true },
    { icon: Icon.pin, t: c.cards[2].t, v: c.allBranches, href: "#branches" },
    { icon: Icon.cal, t: c.cards[3].t, v: ar ? "يوميًا حتى ١٢ منتصف الليل" : "Every day until 12am", href: null },
  ];

  return (
    <div className="live-type contact-white text-black">
      {formTop ? (
        <>
      {/* 1 · Form first: photo hero with the booking form beside the headline */}
      <section id="book" className="mx-auto max-w-[1400px] px-3 sm:px-4 pt-3 sm:pt-4 scroll-mt-24">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#1a1a1a]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(photos.clinic, 2000)} alt="" className="absolute inset-0 size-full scale-[1.03] object-cover blur-[2px]" />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-black/70 via-black/30 to-black/10" />
          <div className="relative mx-auto grid max-w-[1200px] items-center gap-6 px-4 py-6 sm:gap-10 sm:px-8 sm:py-10 lg:grid-cols-12 lg:px-6 lg:py-14">
            <div className="lg:col-span-6 text-white">
              <SectionTag dark>{c.pill}</SectionTag>
              <h1 className="mt-3 sm:mt-4 text-[clamp(28px,4vw,52px)] font-bold leading-[1.05]">{c.formTitle}</h1>
              <p className="mt-3 max-w-[46ch] text-[15px] sm:text-[16.5px] leading-relaxed text-[#d6d6d6]">{c.formSub}</p>
              <ul className="mt-6 hidden gap-3 sm:grid">
                {lead.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#c21c22] text-white">
                      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-6.5" /></svg>
                    </span>{p}
                  </li>
                ))}
              </ul>
              <div className="mt-7 hidden flex-wrap gap-2 lg:flex">
                <a href={`tel:${PHONE}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[14.5px] text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20">{Icon.phone("size-[18px]")}<span dir="ltr">{PHONE_SHOW}</span></a>
                <a href="https://wa.me/966112027500" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[14.5px] text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20">{Icon.wa("size-[18px]")}{c.cards[1].t}</a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <LeadForm t={t} variant="card" />
              <p className="mt-3 px-2 text-[12.5px] leading-relaxed text-[#c4c4c4]">{c.note}</p>
            </div>
          </div>
        </div>
      </section>

      <ContactCards t={t} standalone={standalone} className="pt-8 sm:pt-12" />

        </>
      ) : (
        <>
      {/* 1 · Photo hero + floating contact strip */}
      <section className="mx-auto max-w-[1400px] px-3 sm:px-4 pt-3 sm:pt-4">
        <ImageHero t={t} overlap />
      </section>
      <section className={`relative z-10 mx-auto max-w-[1200px] px-4 ${formTop ? "mt-6 sm:mt-8" : "-mt-6 sm:-mt-7"}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_-28px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.05]">
          {strip.map((x, i) => {
            const inner = (
              <>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fdf2f2] text-[#c21c22] transition-colors group-hover:bg-[#c21c22] group-hover:text-white">{x.icon("size-[18px]")}</span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] text-[#6b7280]">{x.t}</span>
                  <span dir={x.ltr ? "ltr" : undefined} className={`block truncate text-[14.5px] sm:text-[15.5px] font-semibold ${x.ltr ? "rtl:text-right" : ""}`}>{x.v}</span>
                </span>
              </>
            );
            const cls = "group flex items-center gap-3 p-4 sm:p-5 border-black/[0.06] border-b last:border-b-0 sm:[&:nth-child(odd)]:border-e sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:border-e lg:last:border-e-0";
            return x.href ? (
              <a key={x.t} href={x.href} target={x.ext ? "_blank" : undefined} rel="noreferrer" className={`${cls} hover:bg-[#fdf2f2]/60 transition-colors`}>{inner}</a>
            ) : (
              <div key={x.t} className={cls}>{inner}</div>
            );
          })}
        </div>
      </section>

      {/* 2 · Red brand panel with the form */}
      <section id="book" className="mx-auto max-w-[1200px] px-4 pt-16 sm:pt-24 scroll-mt-24">
        <div className="relative overflow-hidden rounded-[32px] bg-[#c21c22] text-white">
          <div className="pointer-events-none absolute -bottom-40 -start-40 size-[460px] rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -top-24 end-1/3 size-[300px] rounded-full bg-black/10 blur-3xl" />
          <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
            <div className="lg:col-span-5 flex flex-col">
              <SectionTag dark>{c.formPill}</SectionTag>
              <h2 className="mt-5 text-[clamp(32px,4vw,52px)] font-bold leading-[1.04]">{c.formTitle}</h2>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed text-[#d6d6d6]">{c.formSub}</p>
              <ol className="mt-8 grid gap-4">
                {lead.points.map((p, k) => (
                  <li key={p} className="flex items-start gap-4">
                    <span className="text-[22px] font-bold leading-none text-white/45 tabular-nums" dir="ltr">{two(k)}</span>
                    <span className="text-[15.5px] leading-snug">{p}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-auto pt-8 text-[13.5px] leading-relaxed text-white/65">{c.note}</p>
            </div>
            <div className="lg:col-span-7"><LeadForm t={t} variant="card" /></div>
          </div>
        </div>
      </section>

        </>
      )}

      {/* 3 · Branches: city rows + big map */}
      <section id="branches" className="mx-auto max-w-[1200px] px-4 pt-20 sm:pt-28 scroll-mt-24">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionTag>{c.findPill}</SectionTag>
            <h2 className="mt-5 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05]">{c.findTitle}</h2>
          </div>
          {!formTop && <p className="text-[16px] text-[#5b5b5b] lg:justify-self-end lg:max-w-[40ch]">{c.findSub}</p>}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {cities.map((x, k) => {
              const on = city === k;
              return (
                <div key={x.name}>
                  <button type="button" onClick={() => { setCity(k); setBranch(0); }} aria-expanded={on}
                    className="group flex w-full items-center gap-4 py-5 text-start">
                    <span className={`text-[15px] tabular-nums transition-colors ${on ? "text-[#c21c22]" : "text-[#9ca3af]"}`} dir="ltr">{two(k)}</span>
                    <span className={`flex-1 text-[26px] sm:text-[30px] font-bold leading-none transition-colors ${on ? "text-black" : "text-[#a6a6a6] group-hover:text-[#4d4d4d]"}`}>{x.name}</span>
                    <span className={`rounded-full px-3 py-1 text-[13px] transition-colors ${on ? "bg-[#c21c22] text-white" : "bg-[#f4f4f4] text-[#6b7280]"}`}>
                      {nf(x.list.length)} {ar ? (x.list.length > 2 && x.list.length < 11 ? "فروع" : "فرع") : x.list.length === 1 ? "branch" : "branches"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                        <div className="flex flex-wrap gap-2 pb-5 ps-10">
                          {x.list.map((name, i) => (
                            <button key={name} type="button" onClick={() => setBranch(i)} aria-pressed={branch === i}
                              className={`rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors ${branch === i ? "bg-black text-white" : "bg-[#fdf2f2] text-black hover:bg-[#fbe7e7]"}`}>{name}</button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-[360px] lg:h-full lg:min-h-[440px] overflow-hidden rounded-[28px] bg-[#f4f4f4]">
              <iframe key={q} title={b} src={`https://www.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed`} loading="lazy"
                className="absolute inset-0 size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[18px] bg-white p-3 ps-4 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)]">
                <div className="min-w-0">
                  <div className="truncate text-[15px] font-semibold">{b}</div>
                  <div className="text-[13px] text-[#6b7280]">{cur.name}</div>
                </div>
                <a href={mapsUrl(b, EN[city])} target="_blank" rel="noreferrer"
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#c21c22] px-5 text-[14px] text-white hover:bg-black transition-colors">
                  {Icon.pin("size-4")}{c.directions}
                </a>
              </div>
            </div>
          </div>
        </div>
        <a href={branchesHref} target={standalone ? "_blank" : undefined} rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[14.5px] font-medium text-[#c21c22]">{c.allBranches} <span className="rtl:rotate-180">→</span></a>
      </section>

      {/* 4 · FAQs */}
      <section className="mx-auto max-w-[1200px] px-4 pt-20 sm:pt-28 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <SectionTag>{c.faqPill}</SectionTag>
            <h2 className="mt-5 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05]">{c.faqTitle}</h2>
            <p className="mt-4 max-w-[40ch] text-[16px] leading-relaxed text-[#5b5b5b]">{c.faqSub}</p>
            <div className="mt-8 rounded-[24px] bg-[#fdf2f2] p-6">
              <div className="text-[18px] font-bold">{t.v2.faq.more}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="https://wa.me/966112027500" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#c21c22] px-5 text-[14.5px] text-white hover:bg-black transition-colors">{Icon.wa("size-[18px]")}{c.cards[1].t}</a>
                <a href={`tel:${PHONE}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14.5px] text-black ring-1 ring-black/10 hover:ring-[#c21c22] transition-shadow">{Icon.phone("size-[18px]")}<span dir="ltr">{PHONE_SHOW}</span></a>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 border-t border-black/[0.08]">
          {t.v2.faq.items.map((it, i) => {
            const on = faq === i;
            return (
              <div key={it.q} className="border-b border-black/[0.08]">
                <button type="button" onClick={() => setFaq(on ? -1 : i)} aria-expanded={on} className="group flex w-full items-start gap-4 py-6 text-start">
                  <span className={`pt-1 text-[14px] tabular-nums transition-colors ${on ? "text-[#c21c22]" : "text-[#9ca3af]"}`} dir="ltr">{two(i)}</span>
                  <span className={`flex-1 text-[18px] sm:text-[20px] font-semibold leading-snug transition-colors ${on ? "text-black" : "text-[#333333] group-hover:text-black"}`}>{it.q}</span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${on ? "rotate-45 bg-[#c21c22] text-white" : "bg-[#f4f4f4] text-black group-hover:bg-[#fdf2f2]"}`}>
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                      <p className="max-w-[56ch] pb-6 ps-10 pe-12 text-[15.5px] leading-relaxed text-[#5b5b5b]">{it.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
      <div className="h-20 sm:h-28" />

      <LiveFooter t={t} standalone={standalone} />
    </div>
  );
}
