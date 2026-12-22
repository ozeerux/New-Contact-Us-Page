"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";

/* Smooth scrolling, in-page anchors, and app-like client navigation for every internal link. */
export default function SmoothScroll() {
  const router = useRouter();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    let id = 0;
    const raf = (time: number) => {
      lenis?.raf(time);
      id = requestAnimationFrame(raf);
    };
    if (lenis) id = requestAnimationFrame(raf);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      if (!a || a.target || a.hasAttribute("download")) return;
      const raw = a.getAttribute("href") || "";
      if (raw.startsWith("#") && raw.length > 1) {
        const el = document.querySelector(raw);
        if (el) {
          e.preventDefault();
          lenis ? lenis.scrollTo(el as HTMLElement, { offset: -80 }) : el.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
      if (raw.startsWith("/") && !raw.startsWith("//")) {
        e.preventDefault();
        // Inside V2, keep every internal link within /v2
        const inV2 = window.location.pathname.startsWith("/v2/");
        const to = inV2 && /^\/(ar|en)(\/|$)/.test(raw) ? `/v2${raw}` : raw;
        router.push(to);
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", onClick);
      lenis?.destroy();
    };
  }, [router]);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
