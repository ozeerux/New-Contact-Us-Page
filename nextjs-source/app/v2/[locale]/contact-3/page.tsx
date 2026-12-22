import { dictFrom } from "@/lib/page";
import ContactV2 from "@/components/v2/contact/ContactV2";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.contact.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
/* Version C — same contact page, with a photo hero instead of the offers banner */
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  return <ContactV2 t={t} />;
}
