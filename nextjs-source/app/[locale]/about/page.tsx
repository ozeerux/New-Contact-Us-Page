import { dictFrom } from "@/lib/page";
import { img, photos } from "@/lib/images";
import PageHero from "@/components/PageHero";
import Story from "@/components/Story";
import Marquee from "@/components/Marquee";
import FoundersNote from "@/components/pages/FoundersNote";
import { Photo, Reveal } from "@/components/ui";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.about.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  const p = t.pages.about;
  const gallery = [photos.clinic, photos.consult, photos.waiting, photos.procedure, photos.chair, photos.exam];
  return (
    <>
      <PageHero t={t} kicker={p.kicker} title={p.title} sub={p.sub} />
      <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-line">
          {p.facts.map((f, i) => (
            <Reveal key={f.v} delay={i * 0.06} className={`py-7 ${i % 2 ? "ps-6 border-s border-line" : ""} ${i >= 2 ? "border-t lg:border-t-0 border-line" : ""} ${i === 2 ? "lg:border-s lg:ps-6" : ""}`}>
              <div className="font-display text-[clamp(40px,5vw,68px)] leading-none font-light text-red">{f.k}</div>
              <div className="mt-2 text-[14px] text-ink-soft">{f.v}</div>
            </Reveal>
          ))}
        </div>
      </section>
      <FoundersNote t={t} />
      <Story t={t} />
      <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 py-16 lg:py-28">
        <h2 className="font-display text-[clamp(34px,4.4vw,64px)] leading-[1.05] tracking-[-0.03em] font-light">{p.valuesTitle}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {p.values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08}>
              <div className="h-full rounded-[24px] bg-paper p-7 ring-1 ring-line">
                <span className="font-display text-[15px] text-red">0{i + 1}</span>
                <h3 className="mt-6 font-display text-[28px] leading-tight">{v.t}</h3>
                <p className="mt-3 text-[15px] text-ink-soft leading-relaxed">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {gallery.map((id, i) => (
            <Reveal key={id} delay={(i % 3) * 0.06}>
              <Photo src={img(id, 800)} alt="" className={`rounded-[22px] ${i % 3 === 1 ? "aspect-[3/4] rounded-t-full" : "aspect-[4/4.2]"}`} />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 rounded-2xl bg-paper px-5 py-4 text-[15px] text-ink-soft ring-1 ring-line">{p.insurance}</p>
      </section>
      <Marquee items={t.marquee} />
    </>
  );
}
