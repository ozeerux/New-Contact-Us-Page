import { img, photos } from "@/lib/images";

const serif = { fontFamily: '"Amiri", serif' };
const fraunces = { fontFamily: '"Fraunces", serif' };
const sansAr = { fontFamily: '"Alexandria", sans-serif' };
const geist = { fontFamily: '"Geist", sans-serif' };

function Links({ base }: { base: string }) {
  return (
    <div className="flex gap-2">
      <a href={`${base}/ar/`} className="inline-flex h-11 items-center rounded-full bg-red px-5 text-[15px] text-paper hover:bg-red-deep transition-colors">العربية</a>
      <a href={`${base}/en/`} className="inline-flex h-11 items-center rounded-full px-5 text-[15px] ring-1 ring-line hover:ring-ink transition-colors" style={geist}>English</a>
    </div>
  );
}

export default function Chooser() {
  const hero = img(photos.heroDoctor, 900);
  return (
    <main className="relative min-h-svh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 khatam opacity-[0.05] [mask-image:radial-gradient(ellipse_at_50%_0%,#000_10%,transparent_65%)]" />
      <div className="relative mx-auto max-w-[1200px] px-5 py-10 sm:py-16">
        <header className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="عيادات الفارابي — Farabi Clinics" width={480} height={239} className="h-20 sm:h-24 w-auto" />
          <h1 className="mt-8 text-[clamp(34px,5vw,56px)] leading-[1.25]" style={sansAr}>اختر نسخة التصميم</h1>
          <p className="mt-2 text-[16px] text-ink-soft" style={geist}>Choose a design version to preview</p>
        </header>

        <div className="mt-10 sm:mt-14 grid gap-5 md:grid-cols-2">
          {/* V1 */}
          <article className="group rounded-[32px] bg-paper p-3 ring-1 ring-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgb(31_21_23/0.45)]">
            <a href="/ar/" className="relative block aspect-[4/3] overflow-hidden rounded-[24px] bg-cream" aria-label="Open V1">
              <div className="absolute inset-0 grid grid-cols-[1fr_0.8fr] items-center gap-4 p-6 sm:p-8">
                <div className="text-[clamp(28px,3.6vw,44px)] leading-[1.3]" style={serif}>
                  رعاية <span className="text-red">تشعر بها</span> في كل زيارة.
                  <div className="mt-3 text-[clamp(16px,1.8vw,22px)] leading-tight text-ink-soft" dir="ltr" style={fraunces}>Care that feels <i className="text-red">personal.</i></div>
                </div>
                <div className="relative h-[85%] overflow-hidden rounded-t-full rounded-b-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={hero} alt="" className="absolute inset-0 size-full object-cover object-[58%_30%] transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
              </div>
            </a>
            <div className="flex flex-wrap items-end justify-between gap-4 px-3 pt-5 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-ink px-2.5 py-0.5 text-[12px] text-paper" style={geist}>V1</span>
                  <h2 className="text-[24px]" style={serif}>تحريري كلاسيكي</h2>
                </div>
                <p className="mt-1 text-[14px] text-ink-soft">خطوط سيرف أنيقة، قوس عربي، وحركة هادئة · <span style={geist}>Editorial serif</span></p>
              </div>
              <Links base="" />
            </div>
          </article>

          {/* V2 */}
          <article className="group rounded-[32px] bg-paper p-3 ring-1 ring-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgb(31_21_23/0.45)]">
            <a href="/v2/ar/" className="relative block aspect-[4/3] overflow-hidden rounded-[24px] bg-cream p-2.5" aria-label="Open V2">
              <div className="grid h-full grid-cols-[1.6fr_1fr] grid-rows-2 gap-2">
                <div className="relative row-span-2 overflow-hidden rounded-[18px] bg-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={hero} alt="" className="absolute inset-0 size-full object-cover object-[60%_30%] transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-paper">
                    <div className="text-[clamp(18px,2.2vw,26px)] font-semibold leading-[1.3]" style={sansAr}>عيادة عائلتك، <span className="text-[#ff8a8f]">في كل المملكة.</span></div>
                    <div className="mt-1.5 text-[12px] font-semibold tracking-tight text-paper/80" dir="ltr" style={geist}>Your family&apos;s clinic.</div>
                  </div>
                </div>
                <div className="rounded-[18px] bg-red p-3.5 text-paper">
                  <div className="text-[clamp(16px,1.8vw,22px)] font-semibold leading-tight" style={sansAr}>خصم ٥٪</div>
                  <div className="mt-1 text-[11px] text-paper/75">على أول حجز</div>
                </div>
                <div className="rounded-[18px] bg-paper p-3.5">
                  <div className="text-[clamp(20px,2.4vw,30px)] font-semibold leading-none" style={geist}>200+</div>
                  <div className="mt-1 text-[11px] text-ink-soft">طبيب</div>
                </div>
              </div>
            </a>
            <div className="flex flex-wrap items-end justify-between gap-4 px-3 pt-5 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-red px-2.5 py-0.5 text-[12px] text-paper" style={geist}>V2</span>
                  <h2 className="text-[22px] font-semibold" style={sansAr}>عصري بتصميم البلاطات</h2>
                </div>
                <p className="mt-1 text-[14px] text-ink-soft">خطوط حديثة، شبكة بلاطات، وبطاقات تفاعلية · <span style={geist}>Bento sans</span></p>
              </div>
              <Links base="/v2" />
            </div>
          </article>
        </div>
        <p className="mt-10 text-center text-[13px] text-ink-soft" style={geist}>Preview · معاينة</p>
      </div>
    </main>
  );
}
