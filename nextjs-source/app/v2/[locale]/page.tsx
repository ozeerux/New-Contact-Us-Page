import { getDict, isLocale, type Locale } from "@/lib/i18n";
import HeroBento from "@/components/v2/HeroBento";
import QuickActions from "@/components/v2/QuickActions";
import Booking from "@/components/Booking";
import Marquee from "@/components/Marquee";
import SpecialitiesFullscreen from "@/components/v2/SpecialitiesFullscreen";
import WhyBento from "@/components/v2/WhyBento";
import OffersStack from "@/components/v2/OffersStack";
import Results from "@/components/Results";
import DoctorsV2 from "@/components/v2/DoctorsV2";
import BranchesV2 from "@/components/v2/BranchesV2";
import FAQ from "@/components/v2/FAQ";
import AppCta from "@/components/AppCta";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = (isLocale(locale) ? locale : "ar") as Locale;
  const t = getDict(l);
  return (
    <>
      <HeroBento t={t} />
      <QuickActions t={t} />
      <Booking t={t} />
      <SpecialitiesFullscreen t={t} />
      <Marquee items={t.marquee} />
      <WhyBento t={t} />
      <OffersStack t={t} />
      <Results t={t} />
      <DoctorsV2 t={t} />
      <BranchesV2 t={t} />
      <FAQ t={t} />
      <AppCta t={t} />
    </>
  );
}
