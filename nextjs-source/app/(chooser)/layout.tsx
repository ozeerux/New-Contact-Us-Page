import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Farabi Clinics — Choose a version | اختر النسخة",
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
};

export default function ChooserLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="intro-seen">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&family=Amiri:wght@400;700&family=Fraunces:ital,opsz,wght@0,9..144,300..500;1,9..144,300..500&family=Geist:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Inter+Tight:wght@400;500&display=swap"
        />
      </head>
      <body className="bg-page text-ink">{children}</body>
    </html>
  );
}
