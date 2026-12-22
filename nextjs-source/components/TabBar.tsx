"use client";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import type { Dict } from "@/lib/i18n";
import { href } from "@/lib/href";

const icons: Record<string, React.ReactNode> = {
  home: <path d="M4 11l8-7 8 7v8a2 2 0 01-2 2h-3v-6h-6v6H6a2 2 0 01-2-2z" />,
  specialities: <path d="M8.5 3C6.5 3 5 4.8 5 7c0 3 1.2 5.3 1.8 8.5.3 2 .9 4.5 2 4.5 1.4 0 1.4-4.5 3.2-4.5s1.8 4.5 3.2 4.5c1.1 0 1.7-2.5 2-4.5.6-3.2 1.8-5.5 1.8-8.5 0-2.2-1.5-4-3.5-4-1.7 0-2.3 1.2-3.5 1.2S10.2 3 8.5 3z" />,
  doctors: <><circle cx="12" cy="7.5" r="3.5" /><path d="M5 20.5c0-4 3.1-7 7-7s7 3 7 7M9.5 14.2l2.5 3.3 2.5-3.3" /></>,
  branches: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0C18.5 15.4 12 21 12 21z" /><circle cx="12" cy="10" r="2.4" /></>,
};

/* App-style bottom navigation for phones and tablets. */
export default function TabBar({ t }: { t: Dict }) {
  const pathname = (usePathname() || "").replace(/\/$/, "");
  const L = t.lang;
  const tabs = [
    { key: "home", path: "/", label: t.tabs.home },
    { key: "specialities", path: "/specialities", label: t.tabs.specialities },
    { key: "book", path: "/book", label: t.tabs.book },
    { key: "doctors", path: "/doctors", label: t.tabs.doctors },
    { key: "branches", path: "/branches", label: t.tabs.branches },
  ];
  const active = (p: string) => (p === "/" ? pathname === `/${L}` || pathname === `/v2/${L}` : pathname.endsWith(p));
  if (pathname.endsWith("/book") || pathname.endsWith("/checkout")) return null; // booking flow uses its own bottom bar

  return (
    <nav className="lg:hidden fixed inset-x-0 bottom-0 z-50 border-t border-line bg-page/90 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]" aria-label="Main">
      <ul className="mx-auto grid max-w-[560px] grid-cols-5 items-end px-2">
        {tabs.map((tab) => {
          const on = active(tab.path);
          if (tab.key === "book")
            return (
              <li key={tab.key} className="flex justify-center">
                <a href={href(L, tab.path)} className="group -mt-6 flex flex-col items-center gap-1 pb-2">
                  <span className={`grid size-[58px] place-items-center rounded-full bg-red text-paper ring-[5px] ring-page shadow-[0_12px_24px_-8px_var(--red)] transition-transform active:scale-90 ${on ? "bg-red-deep" : ""}`}>
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                      <rect x="3.5" y="5" width="17" height="15" rx="3" />
                      <path d="M3.5 9.5h17M8 3v4M16 3v4M12 12.5v4.5M9.75 14.75h4.5" />
                    </svg>
                  </span>
                  <span className={`text-[11px] font-medium ${on ? "text-red" : "text-ink"}`}>{tab.label}</span>
                </a>
              </li>
            );
          return (
            <li key={tab.key}>
              <a href={href(L, tab.path)} className="relative flex flex-col items-center gap-1 pt-2.5 pb-2 active:scale-95 transition-transform">
                {on && <motion.span layoutId="tab-dot" className="absolute top-0 h-[3px] w-8 rounded-b-full bg-red" transition={{ type: "spring", stiffness: 500, damping: 35 }} />}
                <svg viewBox="0 0 24 24" className={`size-[22px] transition-colors ${on ? "text-red" : "text-ink-soft"}`} fill={on ? "currentColor" : "none"} fillOpacity={on ? 0.12 : 0} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {icons[tab.key]}
                </svg>
                <span className={`text-[11px] ${on ? "text-red font-medium" : "text-ink-soft"}`}>{tab.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
