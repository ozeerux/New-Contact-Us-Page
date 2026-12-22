import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDict, isLocale, locales } from "@/lib/i18n";
import SmoothScroll from "@/components/SmoothScroll";
import TabBar from "@/components/TabBar";
import RegisterSW from "@/components/RegisterSW";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: "عيادات الفارابي | Farabi Clinics",
  description:
    "عيادات الفارابي: طب الأسنان والجلدية وطب الأسرة مع أكثر من ٢٠٠ أخصائي في الرياض والمدينة المنورة والدمام.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "الفارابي", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#c01c22",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  return (
    <html lang={locale} dir={t.dir} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('farabi-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&family=Inter+Tight:wght@400;500;600&display=swap"
        />
      </head>
      <body id="top" className="grain bg-page text-ink">
        <Preloader locale={locale} />
        <SmoothScroll />
        <Header t={t} locale={locale} />
        <main className="min-h-[60vh]">{children}</main>
        <Footer t={t} />
        <TabBar t={t} />
        <RegisterSW />
      </body>
    </html>
  );
}
