/* Seconds the hero should wait for the preloader. 0 when the intro was already
   seen this session or the visitor prefers reduced motion (set by an inline
   script in <head> before first paint). */
export const INTRO_SECONDS = 2.1;
export function introDelay(): number {
  if (typeof document === "undefined") return 0;
  return document.documentElement.classList.contains("intro-seen") ? 0 : INTRO_SECONDS;
}
