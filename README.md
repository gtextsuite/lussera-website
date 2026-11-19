# Lussera Properties website

Next.js (App Router) + TypeScript, deployed on Vercel.

## Commands

```
npm ci           # install the exact dependency versions in package-lock.json
npm run dev      # local preview at http://localhost:3000
npm run build    # production build (must finish cleanly before every push)
npm run lint     # type check
```

## Where things live

| What | Where |
| --- | --- |
| Phone numbers, WhatsApp, email, address, navigation, domain, Search Console and Bing codes | `src/config/site.ts` |
| Residences (homepage, Residences page, one page each) | `src/config/residences.ts` + photos in `public/media/residences/` |
| Questions and answers (About page, search and answer engines) | `src/config/faq.ts` |
| Colours, fonts, spacing, all styling | `src/app/globals.css` |
| Page sections | `src/components/` |
| Pages | `src/app/` (one folder per page) |
| Site-wide title, description, business structured data | `src/app/layout.tsx` |
| Per-page titles and share previews | `src/lib/seo.ts`, used by each page |
| Security headers (Content-Security-Policy) | `next.config.ts` |
| Hero film, its still frame, area and city photographs | `public/media/` |
| Share images (1200 x 630 .jpg) | `public/media/share.jpg`, `public/media/share/<residence>.jpg` |
| Icons | `src/app/icon.svg`, `src/app/apple-icon.png`, `src/app/favicon.ico`, `public/icons/` |
| Fonts (Cinzel, Montserrat, self-hosted) | `src/fonts/` |

Generated automatically from the settings above: `/sitemap.xml`, `/robots.txt`, `/llms.txt` (plain summary for answer engines and assistants) and `/manifest.webmanifest`.

## Adding a residence

1. Add 3 to 5 photos to `public/media/residences/` as `<slug>-1.webp`, `<slug>-2.webp` and so on (about 2000 px wide, no developer logos).
2. Add a 1200 x 630 .jpg share image as `public/media/share/<slug>.jpg`.
3. Add an entry in `src/config/residences.ts`. It appears on the homepage, the Residences page, the sitemap and `/llms.txt`.

## Notes

- Motion respects the visitor's "reduce motion" setting: no smooth scrolling, no pinned scenes, no autoplaying film.
- A residence appears on the site only once it has at least one image in `src/config/residences.ts`.
- Starting prices and handover dates are as published by the developers; update them and `priceNote` together.
- The Content-Security-Policy only allows files from this site. Adding an outside service (analytics, maps, a form provider) requires adding its domain in `next.config.ts`.
- `public/.well-known/security.txt` expires on 19 November 2027: update the date before then.
- Fonts are licensed under the SIL Open Font License (see `src/fonts/`).
