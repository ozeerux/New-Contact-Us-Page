import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";
import { Kicker, SplitHeading } from "./ui";

export default function PageHero({ t, kicker, title, sub, children }: { t: Dict; kicker: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 khatam opacity-[0.06] [mask-image:radial-gradient(ellipse_at_80%_0%,#000_10%,transparent_60%)] rtl:[mask-image:radial-gradient(ellipse_at_20%_0%,#000_10%,transparent_60%)]" />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pt-6 sm:pt-10 lg:pt-16 pb-10 lg:pb-14">
        <nav className="mb-8 flex items-center gap-2 text-[13px] text-ink-soft" aria-label="Breadcrumb">
          <a href={href(t.lang, "/")} className="hover:text-red transition-colors">{t.crumbHome}</a>
          <span className="text-line">/</span>
          <span className="text-ink">{kicker}</span>
        </nav>
        <Kicker>{kicker}</Kicker>
        <SplitHeading as="h1" text={title} className="font-display mt-6 max-w-[980px] text-[clamp(42px,6.4vw,96px)] leading-[1] tracking-[-0.035em] font-light" />
        {sub && <p className="mt-6 max-w-[560px] text-[16px] sm:text-[17px] leading-relaxed text-ink-soft">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
