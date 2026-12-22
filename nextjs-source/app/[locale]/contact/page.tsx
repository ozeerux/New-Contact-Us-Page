import { dictFrom } from "@/lib/page";
import { href } from "@/lib/href";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/pages/ContactForm";
import { Arrow, Reveal } from "@/components/ui";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.contact.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  const p = t.pages.contact;
  const cards = [
    { k: p.phone, v: "011 202 7500", href: "tel:0112027500", ltr: true },
    { k: p.whatsapp, v: "+966 11 202 7500", href: "https://wa.me/966112027500", ltr: true },
    { k: p.email, v: "info@farabiclinics.com", href: "mailto:info@farabiclinics.com", ltr: true },
  ];
  return (
    <>
      <PageHero t={t} kicker={p.kicker} title={p.title} sub={p.sub} />
      <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pb-16 lg:pb-28 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 grid gap-3 content-start">
          {cards.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.06}>
              <a href={c.href} className="group flex items-center justify-between gap-4 rounded-[22px] bg-paper p-5 ring-1 ring-line hover:ring-ink transition-shadow">
                <div>
                  <div className="text-[13px] text-ink-soft">{c.k}</div>
                  <div className="mt-1 font-display text-[22px]" dir={c.ltr ? "ltr" : undefined}>{c.v}</div>
                </div>
                <span className="grid size-11 place-items-center rounded-full bg-red text-paper transition-transform group-hover:-rotate-45 rtl:group-hover:rotate-45"><Arrow /></span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <div className="rounded-[22px] bg-ink p-6 text-paper">
              <div className="text-[13px] text-paper/55">{p.hours}</div>
              {t.footer.hours.map((h) => (<div key={h} className="mt-2 text-[16px]">{h}</div>))}
              <a href={href(t.lang, "/branches")} className="mt-5 inline-flex items-center gap-2 text-[14px] text-paper/80 border-b border-paper/30 pb-0.5">{t.pages.branches.kicker}<Arrow className="size-3.5" /></a>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <ContactForm t={t} />
        </div>
      </section>
    </>
  );
}
