import { dictFrom } from "@/lib/page";
import PageHero from "@/components/PageHero";
import BookingFlow from "@/components/pages/BookingFlow";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.book.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  const p = t.pages.book;
  return (
    <>
      <PageHero t={t} kicker={p.kicker} title={p.title} />
      <BookingFlow t={t} />
    </>
  );
}
