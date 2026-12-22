import { Kicker, SplitHeading } from "../ui";

export default function SectionHead({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8 lg:mb-12">
      <div className="max-w-[760px]">
        <Kicker>{kicker}</Kicker>
        <SplitHeading text={title} className="font-display mt-5 text-[clamp(34px,4.6vw,68px)] leading-[1]" />
      </div>
      {children}
    </div>
  );
}
