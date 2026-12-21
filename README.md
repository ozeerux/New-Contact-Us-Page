# Farabi Clinics — New Contact Us page (design preview)

Live preview: **https://ozeerux.github.io/New-Contact-Us-Page/**

The final design (Version 2 — booking form at the top), built two ways:

| Build | Stack | Arabic | English |
|---|---|---|---|
| **Claude's stack** | Next.js 15 · React 19 · Tailwind CSS 4 | [/share/ar/v2/](https://ozeerux.github.io/New-Contact-Us-Page/share/ar/v2/) | [/share/en/v2/](https://ozeerux.github.io/New-Contact-Us-Page/share/en/v2/) |
| **Live site stack** | Nuxt 3.20 · Vue 3.5 · Tailwind CSS 3 · Vant 4 · Nuxt i18n (same as farabiclinics.com) | [/nuxt/ar/](https://ozeerux.github.io/New-Contact-Us-Page/nuxt/ar/) | [/nuxt/en/](https://ozeerux.github.io/New-Contact-Us-Page/nuxt/en/) |

Short links: `/v2` (Claude's stack), `/live` (live site stack), `/ar`, `/en`.

## Nuxt source (for the farabiclinics.com developers)
`nuxt-source/` holds the Nuxt version's source: `pages/index.vue`, `components/` (HeroForm, LeadForm with Vant fields and picker, ContactCards, Branches, Faqs, LiveFooter), `content/ar.json` and `content/en.json` for the copy.

```bash
cd nuxt-source
npm install
npm run dev        # http://localhost:3000/ar/
```

The booking form sends each lead (name, region, service, phone, plus campaign / ad name / source from the ad link) to the URL in `NUXT_PUBLIC_LEADS_ENDPOINT`. It is not connected yet.

This repository holds the built static site served by GitHub Pages.
