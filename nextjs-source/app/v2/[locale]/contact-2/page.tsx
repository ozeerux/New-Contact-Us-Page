import { dictFrom } from "@/lib/page";
import ContactB from "@/components/v2/contact/ContactB";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.contact.kicker} (B) | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  return <ContactB t={t} />;
}
