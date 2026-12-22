import { notFound } from "next/navigation";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import DoctorProfile from "@/components/pages/DoctorProfile";

type P = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getDict("en").doctors.items.map((d) => ({ slug: d.slug }));
}

async function load(params: P["params"]) {
  const { locale, slug } = await params;
  const t = getDict((isLocale(locale) ? locale : "ar") as Locale);
  const index = t.doctors.items.findIndex((d) => d.slug === slug);
  return { t, index };
}

export async function generateMetadata({ params }: P) {
  const { t, index } = await load(params);
  if (index < 0) return {};
  const d = t.doctors.items[index];
  return { title: `${d.name} — ${d.role} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}

export default async function Page({ params }: P) {
  const { t, index } = await load(params);
  if (index < 0) notFound();
  return <DoctorProfile t={t} index={index} />;
}
