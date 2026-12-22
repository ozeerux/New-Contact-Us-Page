/* Official Farabi Clinics logo (public/logo.png). On dark backgrounds it sits on a white card. */
export default function Logo({ light = false, locale = "ar" }: { light?: boolean; locale?: string }) {
  const alt = locale === "ar" ? "عيادات الفارابي — منذ ١٩٩٠" : "Farabi Clinics — since 1990";
  // eslint-disable-next-line @next/next/no-img-element
  const image = <img src="/logo.png" alt={alt} width={480} height={239} className={light ? "h-11 w-auto" : "h-10 sm:h-12 w-auto"} />;
  return light ? <span className="inline-flex rounded-2xl bg-paper px-3 py-2">{image}</span> : image;
}
