import { getDict, isLocale, type Locale } from "@/lib/i18n";
import Hero from "@/components/Hero";
import Booking from "@/components/Booking";
import Marquee from "@/components/Marquee";
import Specialities from "@/components/Specialities";
import Offers from "@/components/Offers";
import Story from "@/components/Story";
import Results from "@/components/Results";
import Doctors from "@/components/Doctors";
import Branches from "@/components/Branches";
import AppCta from "@/components/AppCta";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = (isLocale(locale) ? locale : "en") as Locale;
  const t = getDict(l);
  return (
    <>
        <Hero t={t} />
        <Booking t={t} />
        <Marquee items={t.marquee} />
        <Specialities t={t} />
        <Offers t={t} />
        <Story t={t} />
        <Results t={t} />
        <Doctors t={t} />
        <Branches t={t} />
        <AppCta t={t} />
    </>
  );
}
