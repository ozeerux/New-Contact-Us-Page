import type { Dict } from "@/lib/i18n";
import { Emph, Reveal } from "../ui";

/* Founder's note. The portrait is a monogram until the founder's real photo is supplied. */
export default function FoundersNote({ t }: { t: Dict }) {
  const f = t.founder;
  const ar = t.lang === "ar";
  return (
    <section className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[32px] bg-paper ring-1 ring-line">
        <div className="pointer-events-none absolute inset-0 khatam opacity-[0.04]" />
        <div className="relative grid grid-cols-[minmax(0,1fr)] gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-16">
          {/* Portrait placeholder */}
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto aspect-[4/5] max-w-[360px] overflow-hidden rounded-t-full rounded-b-[26px] bg-gradient-to-b from-red-soft to-sand">
              <div className="absolute inset-0 khatam opacity-[0.12]" />
              <div className="absolute inset-0 grid place-items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo-mark.png" alt="" width={240} height={277} className="w-[42%] opacity-90" />
              </div>
              <span className="absolute bottom-4 inset-x-0 mx-auto w-max rounded-full bg-paper/90 px-3 py-1 text-[12px] text-ink-soft">{f.since}</span>
            </div>
          </Reveal>

          {/* Letter */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex items-center gap-3 text-[13px] tracking-[0.08em] uppercase text-ink-soft">
                <span className="h-px w-8 bg-red" />
                {f.kicker}
              </div>
              <svg viewBox="0 0 48 36" className="mt-6 h-9 w-12 text-red rtl:-scale-x-100" fill="currentColor" aria-hidden>
                <path d="M0 36V20C0 9 6 2 18 0l2 5c-7 2-10 6-10 12h10v19zm26 0V20c0-11 6-18 18-20l2 5c-7 2-10 6-10 12h10v19z" />
              </svg>
              <p className="font-display mt-4 text-[clamp(28px,3.6vw,50px)] leading-[1.18]">
                <Emph text={f.lead} />
              </p>
            </Reveal>
            <div className="mt-8 max-w-[720px] space-y-5">
              {f.paras.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="text-[16.5px] sm:text-[18px] leading-[1.8] text-ink-soft">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
                <div>
                  <div className={`text-[34px] leading-none text-ink/30 ${ar ? "font-display" : "font-display italic"}`} style={{ fontFamily: ar ? undefined : '"Fraunces", serif' }}>
                    {f.name}
                  </div>
                  <div className="mt-2 text-[14px] text-ink-soft">{f.role}</div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.png" alt="" width={480} height={239} className="h-12 w-auto opacity-90" />
              </div>
              <p className="mt-5 text-[12px] text-ink-soft/80">{f.draft}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
