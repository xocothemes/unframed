# Unframed - Minimal Astro Photography Portfolio Theme

[![Unframed theme preview](./preview.webp)](https://unframed.xocoweb.workers.dev/)

[![Astro 7](https://img.shields.io/badge/Astro-7-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Configured-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-84cc16?style=for-the-badge)](./LICENSE)

**Live preview:** https://unframed.xocoweb.workers.dev/

Unframed is a free, minimal Astro theme for photographers who want the work and nothing else. The front page is one masonry wall of photographs that zooms from two columns to a sheet of small prints, with a slider in the header or a pinch on a phone. The type is small, the palette is monochrome, and every photograph keeps its own shape.

## Features

- One masonry wall of every photograph, each kept at its own proportions
- Columns dealt shortest-first in reading order and balanced so the wall ends flush, with no ragged bottom edge
- A slider in the header, from a few large photographs to many small ones
- The chosen size is remembered per screen width and applied before the first paint
- Size changes zoom the whole wall around the photograph in view, so visitors keep their place
- Pinch the wall on a touch screen to change size
- A full-screen viewer that photographs open into from their place on the wall, with captions, arrow keys, and click-to-advance
- Swipes that follow the finger in the viewer, and a drag down to close it
- A link of its own for every photograph, with the Back button closing the viewer
- Photographs listed in one YAML file with alt text and an optional caption, validated at build time
- Responsive images sized to the column they occupy, over placeholders in each photograph's own colours
- About page and contact page with a provider-neutral form, each set in its own config file
- Header that hides on scroll down and returns on scroll up, with a full-screen menu on phones
- Light and dark modes, with the visitor's choice remembered and no flash on load
- Self-hosted Overused Grotesk at a small, even size throughout, larger on phones
- Canonical URLs, sitemap, Open Graph and Twitter/X cards, and JSON-LD
- Accessible skip link, landmarks, keyboard-operable controls, visible focus, and reduced-motion support
- A plain multi-column wall without JavaScript

## Tech Stack

- Astro 7
- Tailwind CSS 4 via the Vite plugin
- TypeScript, Astro content collections, Sharp
- `@astrojs/sitemap`
- Self-hosted Overused Grotesk, with its license notice

## Requirements

- Node.js `22.23.4` or newer
- npm

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Before shipping a change, run type checking, the production build, and the formatter check together:

```bash
npm run release:check
```

## Customization

See [CUSTOMIZATION.md](./CUSTOMIZATION.md) for site settings, photographs, the wall and its slider, the about and contact pages, the logo, fonts, and colours.

Set `siteConfig.siteUrl` in [src/config/site.ts](./src/config/site.ts) before building: canonical URLs, Open Graph images, and the sitemap are all derived from it. The build is static, so any host that serves a directory works: `wrangler.jsonc` is included for Cloudflare Workers, and Netlify, Vercel, GitHub Pages, and object storage behind a CDN need no configuration beyond `npm run build`.

## Content

Photographs live in [src/content/photos](./src/content/photos) and are listed, in the order the wall shows them, in [src/content/photos.yaml](./src/content/photos.yaml).

The bundled photographs are demo content from Unsplash. Replace them with your own work before launch.

## Support

Unframed is free and provided as-is. Bug reports and questions are welcome as [GitHub issues](https://github.com/xocothemes/unframed/issues); custom design and feature work is not included. See [CONTRIBUTING.md](./CONTRIBUTING.md) to propose a change, and [CHANGELOG.md](./CHANGELOG.md) for release history.

## License

MIT — free for personal and commercial projects. See [LICENSE](./LICENSE), which also lists the licenses of the bundled font and photographs.

## Credits

- Demo photographs by [Simone Hutsch](https://unsplash.com/@heysupersimi), under the [Unsplash License](https://unsplash.com/license)
- [Overused Grotesk](https://github.com/RandomMaerks/Overused-Grotesk) by RandomMaerks, under the SIL Open Font License
- Logomark from [Untitled UI logos](https://www.untitledui.com/logos)
