import { dictFrom } from "@/lib/page";
import PageHero from "@/components/PageHero";
import BranchesDirectory from "@/components/pages/BranchesDirectory";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P) {
  const t = await dictFrom(params);
  return { title: `${t.pages.branches.kicker} | ${t.lang === "ar" ? "عيادات الفارابي" : "Farabi Clinics"}` };
}
export default async function Page({ params }: P) {
  const t = await dictFrom(params);
  const p = t.pages.branches;
  return (
    <>
      <PageHero t={t} kicker={p.kicker} title={p.title} sub={p.sub} />
      <BranchesDirectory t={t} />
    </>
  );
}
