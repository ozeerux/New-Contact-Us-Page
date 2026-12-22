/* Section label: text with a short fading rule. */
export default function SectionTag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex w-fit items-center gap-3 text-[12.5px] font-semibold uppercase tracking-[0.14em] ${dark ? "text-white" : "text-[#c21c22]"}`}>
      {children}
      <span className={`h-px w-12 ${dark ? "bg-gradient-to-r rtl:bg-gradient-to-l from-white/60 to-transparent" : "bg-gradient-to-r rtl:bg-gradient-to-l from-[#c21c22]/70 to-transparent"}`} />
    </span>
  );
}
