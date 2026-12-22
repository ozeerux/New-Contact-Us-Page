"use client";
import { useEffect, useState } from "react";
import { BASE } from "@/lib/base";

/* Floating stack switch, shown once the visitor scrolls past the top. */
export default function FloatingSwitch({ lang }: { lang: "ar" | "en"; active?: 1 | 2 }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 280);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const ar = lang === "ar";
  return (
    <div className={`fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 transition-all duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <div className="flex items-center gap-2 rounded-full bg-black/85 p-1.5 ps-4 text-[13px] sm:text-[13.5px] text-white shadow-[0_18px_40px_-12px_rgb(0_0_0/0.5)] backdrop-blur">
        <span className="hidden sm:inline text-white/60">{ar ? "اختر التقنية" : "Choose stack"}</span>
        <span aria-current="page" className="whitespace-nowrap rounded-full bg-[#c21c22] px-3.5 sm:px-4 py-2 text-white"><span className="sm:hidden">Claude</span><span className="hidden sm:inline">{ar ? "تقنية Claude" : "Claude's stack"}</span></span>
        <a href={`${BASE}/nuxt/${lang}/`} className="whitespace-nowrap rounded-full px-3.5 sm:px-4 py-2 text-white/80 hover:bg-white/10 transition-colors"><span className="sm:hidden">{ar ? "الموقع الحالي" : "Live site"}</span><span className="hidden sm:inline">{ar ? "تقنية الموقع الحالي" : "Live site stack"}</span></a>
      </div>
    </div>
  );
}
