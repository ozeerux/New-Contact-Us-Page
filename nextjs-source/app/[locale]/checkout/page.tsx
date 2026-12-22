import { dictFrom } from "@/lib/page";
import CheckoutFlow from "@/components/pages/CheckoutFlow";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.checkout.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  return <CheckoutFlow t={t} />;
}
