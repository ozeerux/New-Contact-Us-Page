/* Locale-aware internal link. "/" → "/ar/", "/doctors" → "/ar/doctors/". Anchors pass through. */
export function href(lang: string, path: string) {
  if (path.startsWith("#") || path.startsWith("http")) return path;
  const clean = path.replace(/^\/|\/$/g, "");
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}
