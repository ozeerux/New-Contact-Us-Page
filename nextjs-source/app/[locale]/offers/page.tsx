import { dictFrom } from "@/lib/page";
import { href } from "@/lib/href";
import { img, photos } from "@/lib/images";
import PageHero from "@/components/PageHero";
import AppCta from "@/components/AppCta";
import { Arrow, Photo, Reveal } from "@/components/ui";

const offerPhotos = [photos.exam, photos.model, photos.consult, photos.skin];

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.offers.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  const p = t.pages.offers;
  return (
    <>
      <PageHero t={t} kicker={p.kicker} title={p.title} sub={p.sub} />
      <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pb-12">
        <div className="grid gap-5 sm:grid-cols-2">
          {t.offers.items.map((o, i) => (
            <Reveal key={o.name} delay={(i % 2) * 0.08}>
              <a href={href(t.lang, "/book")} className="group grid overflow-hidden rounded-[28px] bg-paper ring-1 ring-line sm:grid-cols-[1fr_1.1fr] hover:shadow-[0_30px_60px_-34px_rgb(31_21_23/0.45)] transition-shadow">
                <div className="relative h-[200px] sm:h-full min-h-[240px] overflow-hidden">
                  <Photo src={img(offerPhotos[i], 800)} alt={o.name} className="size-full" imgClassName="group-hover:scale-[1.06] !duration-[1.2s]" />
                  <span className="absolute top-4 start-4 rounded-full bg-paper/90 px-3 py-1 text-[12.5px] backdrop-blur">{o.where}</span>
                </div>
                <div className="p-6 sm:p-7 flex flex-col">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-[64px] leading-none tracking-[-0.04em] font-light text-red">{o.big}</span>
                    {o.unit && <span className="font-display text-[24px] italic text-ink-soft">{o.unit}</span>}
                  </div>
                  <h2 className="mt-4 text-[20px] font-medium">{o.name}</h2>
                  <p className="mt-1 text-[14.5px] text-ink-soft">{o.desc}</p>
                  <p className="mt-4 text-[13px] text-ink-soft">{o.valid}</p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-2 text-[15px] font-medium text-red">
                    {t.offers.book}
                    <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 rounded-2xl bg-red-soft px-5 py-4 text-[15px] text-red-deep">{p.app}</p>
      </section>
      <AppCta t={t} />
    </>
  );
}
