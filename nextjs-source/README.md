# Farabi Clinics — homepage redesign (Arabic-first, mobile-first)

Next.js 15 + Tailwind CSS 4 + Motion + Lenis. English and Arabic (RTL).

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. It redirects to the Arabic site at `/ar`; English is at `/en`.

## Deploy to Netlify

**Drag and drop:** run `npm run export`, then drag the `out` folder onto https://app.netlify.com/drop.

**From Git:** push this project to GitHub and import it in Netlify. `netlify.toml` already sets the
build command (`npm run export`) and publish folder (`out`). The root `/` redirects to `/ar/`.

## Where things live

| What | File |
| --- | --- |
| Brand colors (change the red here) | `app/globals.css` → `:root` |
| All English and Arabic copy | `lib/i18n.ts` |
| Page section order | `app/[locale]/page.tsx` |
| Sections | `components/*.tsx` |
| Scroll/reveal helpers | `components/ui.tsx` |
| Logo (placeholder wordmark) | `components/Logo.tsx` |

## Placeholders to replace with real content

- **Logo**: swap `components/Logo.tsx` for the official Farabi logo.
- **Brand red**: currently `#c8102e`; set the exact hex in `app/globals.css`.
- **Specialities**: the 8 listed are examples; edit them in `lib/i18n.ts`.
- **Doctors**: cards use "Doctor name" and illustrated portraits; connect to the real doctors API/photos.
- **Before & after**: an illustration stands in for real patient photos (use only with patient consent).
- **Hero art**: the arch artwork can be replaced with a clinic photo.
- **Booking widget**: the "Find a slot" button links to the live booking page; wire the selects to the real services/branches/doctors API.
- **App links / socials**: set the real App Store, Google Play and social URLs.

## Animations

- Word-by-word headline reveals (`SplitHeading`)
- Parallax hero arch and floating cards
- Count-up stats
- Scroll-linked text highlight in the About section
- Draggable before/after slider with a teaser sweep
- Pinned horizontal scroll for the doctors row
- Hover fills on specialities and branches
- Smooth scrolling (Lenis), auto-hiding header
- All motion respects "reduce motion" system settings
