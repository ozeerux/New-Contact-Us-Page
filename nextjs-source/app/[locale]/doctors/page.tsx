import { dictFrom } from "@/lib/page";
import PageHero from "@/components/PageHero";
import DoctorsDirectory from "@/components/pages/DoctorsDirectory";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.doctors.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  const p = t.pages.doctors;
  return (
    <>
      <PageHero t={t} kicker={p.kicker} title={p.title} sub={p.sub} />
      <DoctorsDirectory t={t} />
    </>
  );
}
