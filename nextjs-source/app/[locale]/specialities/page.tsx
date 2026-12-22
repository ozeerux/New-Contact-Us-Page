import { dictFrom } from "@/lib/page";
import PageHero from "@/components/PageHero";
import SpecialitiesDirectory from "@/components/pages/SpecialitiesDirectory";
import Booking from "@/components/Booking";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.specialities.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  const p = t.pages.specialities;
  return (
    <>
      <PageHero t={t} kicker={p.kicker} title={p.title} sub={p.sub} />
      <SpecialitiesDirectory t={t} />
      <Booking t={t} />
    </>
  );
}
