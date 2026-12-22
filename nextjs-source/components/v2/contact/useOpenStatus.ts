"use client";
import { useEffect, useState } from "react";

/* Live open/closed status in Riyadh time (UTC+3).
   Sat–Thu 08:00–24:00, Fri 16:00–24:00. Returns null until mounted (no hydration mismatch). */
export type OpenStatus = { open: boolean; minsLeft: number; opensAt: number; tomorrow: boolean; dayIndex: number; hour: number };

export function riyadhNow() {
  const d = new Date(Date.now() + 3 * 3600_000);
  const jsDay = d.getUTCDay(); // 0 Sun … 6 Sat
  const dayIndex = (jsDay + 1) % 7; // 0 Sat … 6 Fri
  return { dayIndex, hour: d.getUTCHours() + d.getUTCMinutes() / 60 };
}

export const openHourFor = (dayIndex: number) => (dayIndex === 6 ? 16 : 8);

export function useOpenStatus(): OpenStatus | null {
  const [s, setS] = useState<OpenStatus | null>(null);
  useEffect(() => {
    const tick = () => {
      const { dayIndex, hour } = riyadhNow();
      const openH = openHourFor(dayIndex);
      const open = hour >= openH;
      setS({ open, minsLeft: Math.round((24 - hour) * 60), opensAt: openH, tomorrow: false, dayIndex, hour });
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return s;
}

export function formatHour(h: number, ar: boolean) {
  const d = new Date(Date.UTC(2026, 0, 1, h, 0));
  return new Intl.DateTimeFormat(ar ? "ar-SA" : "en-US", { hour: "numeric", timeZone: "UTC" }).format(d);
}
