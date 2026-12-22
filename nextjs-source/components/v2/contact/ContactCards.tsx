import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { Reveal } from "../../ui";
import { Icon, PHONE, PHONE_SHOW, WA_SHOW } from "./shared";

/* Four light-red contact cards: Call · WhatsApp · Visit a branch · Opening hours. */
type Card = { icon: (c?: string) => React.ReactElement; t: string; d: string; v: string | null; href: string | null; ext?: boolean; hours?: string[] };

export default function ContactCards({ t, standalone = false, className = "pt-8 sm:pt-10" }: { t: Dict; standalone?: boolean; className?: string }) {
  const c = t.contact2.a.c3;
  const cards: Card[] = [
    { icon: Icon.phone, ...c.cards[0], v: PHONE_SHOW, href: `tel:${PHONE}` },
    { icon: Icon.wa, ...c.cards[1], v: WA_SHOW, href: "https://wa.me/966112027500", ext: true },
    { icon: Icon.pin, ...c.cards[2], v: c.allBranches, href: standalone ? `https://farabiclinics.com/${t.lang}/branches` : href(t.lang, "/branches") },
    { icon: Icon.cal, ...c.cards[3], v: null, href: null, hours: t.footer.hours },
  ];
  return (
    <section className={`mx-auto max-w-[1200px] px-4 ${className} grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`}>
      {cards.map((x, i) => {
        const inner = (
          <>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#c21c22] text-white transition-colors group-hover:bg-black">{x.icon("size-[18px]")}</span>
            <div className="min-w-0">
              <div className="sm:mt-10 text-[18px] sm:text-[19px] font-bold">{x.t}</div>
              {x.d && <p className="mt-1 sm:mt-1.5 text-[14px] leading-relaxed text-[#5b5b5b]">{x.d}</p>}
              {x.hours && <div className="mt-1.5 grid gap-0.5 text-[14px] text-[#5b5b5b]">{x.hours.map((h) => <span key={h}>{h}</span>)}</div>}
              {x.v && <div dir={i < 2 ? "ltr" : undefined} className={`mt-2 sm:mt-3 text-[15px] font-medium ${i < 2 ? "rtl:text-right" : "text-[#c21c22]"}`}>{x.v}</div>}
            </div>
          </>
        );
        const cls = "group flex h-full flex-row items-start gap-4 sm:flex-col sm:gap-0 rounded-[22px] bg-[#fdf2f2] p-5 sm:p-6 ring-1 ring-[#c21c22]/[0.06]";
        return (
          <Reveal key={x.t} delay={i * 0.06} className="h-full">
            {x.href ? (
              <a href={x.href} target={x.ext ? "_blank" : undefined} rel="noreferrer" className={`${cls} hover:bg-[#fbe7e7] transition-colors`}>{inner}</a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </Reveal>
        );
      })}
    </section>
  );
}
