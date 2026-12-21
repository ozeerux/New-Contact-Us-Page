// Farabi Clinics — Contact page (Version 2), built on the live site's stack:
// Nuxt 3 + Vue 3 + Tailwind CSS 3 + Vant 4 + Nuxt i18n.
export default defineNuxtConfig({
  compatibilityDate: "2025-01-01",
  ssr: true,
  modules: ["@nuxtjs/tailwindcss", "@nuxtjs/i18n", "@vant/nuxt"],
  css: ["~/assets/css/main.css"],
  app: {
    // e.g. /New-Contact-Us-Page/nuxt/ on GitHub Pages; "/" locally
    baseURL: process.env.NUXT_APP_BASE_URL || "/",
    head: {
      meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }, { name: "robots", content: "noindex, nofollow" }, { name: "theme-color", content: "#c21c22" }],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700&display=swap" },
      ],
    },
  },
  runtimeConfig: {
    public: {
      // Root of the whole preview site (used to link to the Next.js version), e.g. /New-Contact-Us-Page
      siteRoot: process.env.NUXT_PUBLIC_SITE_ROOT || "",
      leadsEndpoint: process.env.NUXT_PUBLIC_LEADS_ENDPOINT || "",
    },
  },
  i18n: {
    locales: [
      { code: "ar", language: "ar-SA", dir: "rtl", name: "العربية" },
      { code: "en", language: "en-US", dir: "ltr", name: "English" },
    ],
    defaultLocale: "ar",
    strategy: "prefix",
    detectBrowserLanguage: false,
    bundle: { optimizeTranslationDirective: false },
  },
  vant: { lazyload: false },
  nitro: { prerender: { routes: ["/ar/", "/en/"], crawlLinks: false } },
  router: { options: { strict: false } },
  devtools: { enabled: false },
});
