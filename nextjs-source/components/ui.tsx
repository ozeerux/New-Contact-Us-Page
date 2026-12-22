"use client";
import { motion, useInView, animate } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Renders "plain *emphasised*" with the starred part in italic brand red. */
export function Emph({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") ? (
          <em key={i} className={`not-italic [html[lang=en]_&]:italic text-red ${className}`}>
            {p.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/** Fade + rise on scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose words slide up out of a mask, one after another. */
export function SplitHeading({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}) {
  // Keep *emphasis* groups together, split the rest into words
  const tokens: { w: string; em: boolean }[] = [];
  text.split(/(\*[^*]+\*)/g).forEach((chunk) => {
    const em = chunk.startsWith("*");
    const clean = em ? chunk.slice(1, -1) : chunk;
    clean.split(" ").filter(Boolean).forEach((w) => tokens.push({ w, em }));
  });
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {tokens.map((tk, i) => (
        <span key={i} className="split-mask inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${tk.em ? "text-red [html[lang=en]_&]:italic" : ""}`}
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.9, ease }}
          >
            {tk.w}
          </motion.span>
          {i < tokens.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </MotionTag>
  );
}

/** Number that counts up the first time it scrolls into view. */
export function Counter({ to, suffix = "", locale }: { to: number; suffix?: string; locale: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  const fmt = new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-US").format(val);
  return (
    <span ref={ref}>
      {fmt}
      {suffix}
    </span>
  );
}

export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 text-[13px] tracking-[0.08em] uppercase ${
        light ? "text-paper/70" : "text-ink-soft"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-paper/50" : "bg-red"}`} />
      {children}
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={`size-4 rtl:-scale-x-100 ${className}`}
      aria-hidden
    >
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

/** Remote photo that fades/zooms in once loaded, over a soft placeholder tint. */
export function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`${/(^|\s)absolute(\s|$)/.test(className) ? "" : "relative "}overflow-hidden bg-sand ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-[1.2s] ease-[var(--ease-out-expo)] ${
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.06]"
        } ${imgClassName}`}
      />
    </div>
  );
}
