import type { Dict } from "@/lib/i18n";
import { Reveal } from "../../ui";
import SectionTag from "./SectionTag";
import { Icon } from "./shared";

/* Before your visit — three simple tip cards. */
export default function VisitPrep({ t }: { t: Dict }) {
  const c = t.contact2.a.c3;
  const ar = t.lang === "ar";
  const icons = [Icon.cal, Icon.pin, Icon.phone];

  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-20 sm:pt-28">
      <SectionTag>{c.tipsPill}</SectionTag>
      <h2 className="mt-5 max-w-[16ch] text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05]">{c.tipsTitle}</h2>
      <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-[#5b5b5b]">{c.tipsSub}</p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {c.tips.map((x, k) => (
          <Reveal key={x.t} delay={k * 0.06} className="h-full">
            <div className="flex h-full flex-col rounded-[24px] border border-[#e5e7eb] bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-full bg-[#f4f4f4] text-black">{icons[k]("size-5")}</span>
                <span className="text-[14px] text-[#6b7280]">{c.tip} {ar ? ["٠١", "٠٢", "٠٣"][k] : `0${k + 1}`}</span>
              </div>
              <h3 className="mt-14 text-[20px] font-bold leading-snug">{x.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#6b7280]">{x.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
