import { getDict, isLocale, type Locale } from "./i18n";

export async function dictFrom(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : "ar";
  return getDict(l);
}
