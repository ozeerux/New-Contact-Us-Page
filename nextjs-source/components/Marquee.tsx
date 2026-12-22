export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line py-6 my-10 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
        {row.map((m, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-[clamp(22px,2.4vw,34px)] font-light tracking-tight">
            {m}
            <svg viewBox="0 0 20 20" className="size-4 text-red" aria-hidden>
              <path d="M10 0l2.4 7.6L20 10l-7.6 2.4L10 20l-2.4-7.6L0 10l7.6-2.4z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
