import ar from "~/content/ar.json";
import en from "~/content/en.json";

export const PHONE = "0112027500";
export const PHONE_SHOW = "011 202 7500";
export const WA_SHOW = "+966 11 202 7500";
export const WA_URL = "https://wa.me/966112027500";
export const EN_CITIES = ["Riyadh", "Madinah", "Dammam", "Khamis Mushait"];
export const CLINIC_PHOTO = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=80";
export const mapsUrl = (branch: string, city: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Farabi Clinics ${branch} ${city}`)}`;

/* Page text for the current locale (same copy as the Next.js version). */
export function useContent() {
  const { locale } = useI18n();
  const t = computed(() => (locale.value === "ar" ? ar : en));
  const isAr = computed(() => locale.value === "ar");
  const two = (k: number) => (isAr.value ? ["٠١", "٠٢", "٠٣", "٠٤"][k] : `0${k + 1}`);
  const nf = (n: number) => (isAr.value ? new Intl.NumberFormat("ar-SA").format(n) : String(n));
  return { t, isAr, two, nf, locale };
}
