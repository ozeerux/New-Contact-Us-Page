import type { Dict } from "@/lib/i18n";
import { BASE } from "@/lib/base";

/* Top bar for the shareable preview: logo · "Contact page [Claude's stack | Live site stack]" · language.
   Both options show the same Version 2 design: this Next.js build, and the Nuxt build in /nuxt/. */
export default function ShareBar({ t }: { t: Dict; active?: 1 | 2 }) {
  const ar = t.lang === "ar";
  const other = ar ? "en" : "ar";
  const labels = ar ? ["تقنية Claude", "تقنية الموقع الحالي"] : ["Claude's stack", "Live site stack"];
  const short = ar ? ["Claude", "الموقع الحالي"] : ["Claude", "Live site"];
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-3 sm:px-4">
        <a href={`${BASE}/`} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/logo.png`} alt={ar ? "عيادات الفارابي" : "Farabi Clinics"} className="h-9 sm:h-10 w-auto" />
        </a>
        <div className="flex items-center gap-3 text-[13px] sm:text-[14px]">
          <span className="hidden md:inline text-[#6b7280]">{ar ? "صفحة التواصل" : "Contact page"}</span>
          <nav className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/10">
            <span aria-current="page" className="whitespace-nowrap rounded-full bg-[#c21c22] px-3 sm:px-4 py-1.5 text-white"><span className="sm:hidden">{short[0]}</span><span className="hidden sm:inline">{labels[0]}</span></span>
            <a href={`${BASE}/nuxt/${t.lang}/`} className="whitespace-nowrap rounded-full px-3 sm:px-4 py-1.5 text-[#6b7280] hover:text-black transition-colors"><span className="sm:hidden">{short[1]}</span><span className="hidden sm:inline">{labels[1]}</span></a>
          </nav>
        </div>
        <a href={`${BASE}/share/${other}/v2/`} className="shrink-0 rounded-full border border-black/10 px-3.5 py-1.5 text-[13.5px] hover:border-[#c21c22]">{ar ? "English" : "العربية"}</a>
      </div>
    </header>
  );
}
