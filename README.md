# RGBLibrary – Motion Library

A free library of live web animations and app screens. Browse 686 animation cards across 49 sections (hero sections, buttons, loaders, dashboards, mobile apps, sidebars and more), preview each one, and copy the prompt, the code, a full demo page, or the full spec.

**Live site:** https://mypersonallibrary.vercel.app

## Features

- 49 sections, each its own static page (`/forms/`, `/pricing/`...) with its own title, description and canonical URL
- 686 cards built from 77 animation types, with color and speed variants
- Large preview window with Copy prompt, Copy code, Copy with demo and Copy full spec
- Search within a section, with suggestions from other sections when nothing matches
- Light and dark theme, pause/play for all animations
- Mobile-friendly layout with a slide-in section menu
- Sitemap and robots.txt for search engines

## Tech stack

- [Astro](https://astro.build) 7, static output
- Plain CSS animations (no animation library required)
- Sitemap via `@astrojs/sitemap`
- Hosted on [Vercel](https://vercel.com)

## Run it locally

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev       # live-reloading dev server at http://localhost:4321
npm run build     # build static pages into dist/
npm run preview   # serve the built site at http://localhost:4321
```

## Project structure

```
src/
  content/sections/   one JSON file per section (its name, description, order, SEO text and cards)
  animations/         one file per animation type (HTML + CSS for the preview)
  features/           one file per part of the page (search, preview window, theme toggle...)
  layouts/Base.astro  the page shell; lists every feature
  pages/              one page per section, plus robots.txt
  lib/                schemas, data loading and shared helpers
  styles/global.css   colors, layout and shared buttons
public/               files served as-is (images, favicon)
```

## Adding or removing things

Every feature, section and animation lives in its own file.

| To add or remove | Do this |
|------------------|---------|
| A section | Add or delete a JSON file in `src/content/sections/`. The file name becomes the URL. |
| An animation | Add or delete a file in `src/animations/`. It is picked up automatically. |
| A page feature | Add or delete a file in `src/features/`, plus its import and tag in `src/layouts/Base.astro`. |

Each file is checked against a schema when the site builds. A missing field, a card pointing to an animation that doesn't exist, or an animation whose `id` doesn't match its file name stops the build with a message that names the file.

## License

All rights reserved. Not yet released under an open-source license.
