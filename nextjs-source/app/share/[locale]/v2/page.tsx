import { dictFrom } from "@/lib/page";
import ContactV2 from "@/components/v2/contact/ContactV2";
import ShareBar from "@/components/share/ShareBar";
import FloatingSwitch from "@/components/share/FloatingSwitch";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.lang === "ar" ? "تواصل معنا" : "Contact us"} — ${t.lang === "ar" ? "تقنية Claude" : "Claude's stack"} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  return (
    <>
      <ShareBar t={t} active={2} />
      <main><ContactV2 t={t} standalone formTop /></main>
      <FloatingSwitch lang={t.lang as "ar" | "en"} active={2} />
    </>
  );
}
