export function StoreButton({ kind, top, label, small = false }: { kind: "play" | "ios"; top: string; label: string; small?: boolean }) {
  return (
    <a
      href="#"
      dir="ltr"
      className={`inline-flex items-center gap-2.5 rounded-xl bg-ink text-paper ring-1 ring-paper/15 hover:bg-black hover:-translate-y-0.5 transition-all ${
        small ? "h-11 px-3.5" : "h-[52px] px-4"
      }`}
    >
      <svg viewBox="0 0 24 24" className={small ? "size-5" : "size-6"} aria-hidden>
        {kind === "ios" ? (
          <path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.4-1-2.4-4zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z" />
        ) : (
          <>
            <path fill="#34a853" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z" />
            <path fill="#fbbc04" d="m16.6 15.2-3.2-3.2 3.2-3.2 3.7 2.1c1 .6 1 1.6 0 2.2z" />
            <path fill="#ea4335" d="M13.4 12 3.6 21.7c.3.2.8.2 1.3-.1l11.7-6.4z" />
            <path fill="#4285f4" d="M13.4 12 16.6 8.8 4.9 2.4c-.5-.3-1-.3-1.3-.1z" />
          </>
        )}
      </svg>
      <span className="text-start leading-tight">
        <span className={`block opacity-70 ${small ? "text-[8.5px]" : "text-[10px]"}`}>{top}</span>
        <span className={`block font-semibold ${small ? "text-[13px]" : "text-[15px]"}`}>{label}</span>
      </span>
    </a>
  );
}
