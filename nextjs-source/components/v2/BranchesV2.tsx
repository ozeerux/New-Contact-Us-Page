import type { Dict } from "@/lib/i18n";
import BranchesDirectory from "../pages/BranchesDirectory";
import SectionHead from "./SectionHead";

export default function BranchesV2({ t }: { t: Dict }) {
  return (
    <section id="branches" className="pt-16 sm:pt-24 scroll-mt-24">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-6">
        <SectionHead kicker={t.branches.kicker} title={t.branches.title} />
      </div>
      <BranchesDirectory t={t} />
    </section>
  );
}
