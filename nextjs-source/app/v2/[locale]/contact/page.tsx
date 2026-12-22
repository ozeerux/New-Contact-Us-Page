import { dictFrom } from "@/lib/page";
import ContactA from "@/components/v2/contact/ContactA";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.contact.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  return <ContactA t={t} />;
}
