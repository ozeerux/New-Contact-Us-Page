import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../../globals.css";
import { getDict, isLocale, locales } from "@/lib/i18n";
import { BASE } from "@/lib/base";

/* Standalone preview of the Contact page (two versions) — no site menu, no other pages. */
export const metadata: Metadata = {
  title: "Farabi Clinics — Contact page preview",
  icons: { icon: `${BASE}/favicon.png` },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#c21c22", width: "device-width", initialScale: 1 };
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function ShareLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <html lang={locale} dir={t.dir} className="v2 intro-seen scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" />
      </head>
      <body className="bg-white text-black">{children}</body>
    </html>
  );
}
