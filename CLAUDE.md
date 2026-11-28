# RGBLibrary (Astro)

A motion library site: 49 sections (one page each), 686 animation cards, 77 animation types. Built with Astro 7 as a static site.

## Commands

- `npm run dev`: live-reloading dev server at http://localhost:4321
- `npm run build`: builds static pages into `dist/`. Fails with the file name if any file breaks the schema.
- `npm run preview`: serves `dist/` at http://localhost:4321 to check the built site

## Rule: one feature = one file

| What | Where | Add | Remove |
|------|-------|-----|--------|
| Section (sidebar entry + its page + its cards) | `src/content/sections/<id>.json` | add a file | delete the file |
| Animation type | `src/animations/<id>.ts` | add a file | delete the file (cards using it then fail the build, by design) |
| Page feature (banner, search, viewer...) | `src/features/<name>.astro` | add a file + its import and tag in `src/layouts/Base.astro` | delete the file + those two lines |

Features never import each other. They talk through DOM events: `rgb:filter` (search), `rgb:open` (card clicked), `rgb:open-tip` (coffee button). Removing one feature never breaks another.

## Schema

- Sections: `src/content.config.ts` (name, description, order, seo.title, seo.description, items as [card title, animation id]). The file name is the URL: `pricing.json` -> `/pricing/`. Lowest `order` is the home page `/`.
- Animations: `src/lib/animation-schema.ts` (id must match file name, desc, tags, duration, easing, html, css, optional init). Checked in `src/lib/animations.ts`.
- Cross-check: a card pointing to a missing animation stops the build (`src/lib/site.ts`).

## Other files

- `src/pages/[...section].astro`: makes one static page per section.
- `src/lib/site.ts`: site name, color/speed variants, section loading, card data.
- `src/lib/anim-helpers.ts`: helpers animation files use (`d`, `ph`, `rep`, `IMG`, `LOGOS`, `HEART`, `BASE_CSS`). Keep it import-free; animation files can load in the browser.
- `src/lib/client.ts`: browser helpers (copy text, clipboard, start JS animations).
- `src/styles/global.css`: color tokens, layout, shared buttons.
- `public/`: files served as-is (QR image, favicon).

## Advanced animation (later)

An animation file can add `init(el, item)`, and may import a library (e.g. `import { gsap } from 'gsap'` after `npm install gsap`). That file's JavaScript downloads only on pages where its cards appear. No animation uses this yet, so this path is untested.

## SEO (later)

In place: one static page per section with its own `<title>`, meta description, `<h1>`, Open Graph title/description, and canonical URL (from `site` in `astro.config.mjs`). Sitemap at `/sitemap-index.xml` (`@astrojs/sitemap`, lists every page automatically) and `/robots.txt` (`src/pages/robots.txt.ts`). Still to do: social preview image, structured data, submit the sitemap in Google Search Console.

## Notes

- Keep every text size 16px; headings differ by weight only (user preference). Exception: icon glyphs inside previews.
- Mobile: tested at 320, 390 and 768px. Phone styles live in each feature file (breakpoints 900px and 600px); tap targets at least 44px.
- Location: `C:\Dev\rgblibrary-astro`, outside OneDrive so `node_modules` is not synced. Backup and deploys: GitHub `buenavistarouel-bit/mypersonallibrary` (public as of 2026-11-28; contains the GCash QR), branch `main`. Pushing to `main` redeploys on Vercel once the project is connected. The older plain-HTML version stays in OneDrive `CLAUDE CODE/Projects/rgblibrary`.
- `dist/` uses root paths (`/_astro/...`), so it must be served (preview server or hosting); double-clicking `dist/index.html` will not work.
