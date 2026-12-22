import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";

export default function VersionSwitch({ t, active }: { t: Dict; active: 0 | 1 }) {
  const c = t.contact2;
  return (
    <div className="flex items-center gap-3 text-[13px]">
      <span className="text-ink-soft hidden sm:inline">{c.switchLabel}</span>
      <div className="inline-flex rounded-full bg-paper p-1 ring-1 ring-line">
        {c.versions.map((v, k) => (
          <a key={v} href={href(t.lang, k === 0 ? "/contact" : "/contact-2")} aria-current={k === active ? "page" : undefined}
            className={`rounded-full px-4 py-1.5 transition-colors ${k === active ? "bg-red text-paper" : "text-ink-soft hover:text-ink"}`}>{v}</a>
        ))}
      </div>
    </div>
  );
}
