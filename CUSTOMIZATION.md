# Customization

Everything you are expected to change, and where it lives. Nothing here needs a component edited.

## Site settings

[`src/config/site.ts`](./src/config/site.ts) holds the site's identity and the settings of the wall.

| Setting                                   | What it does                                                                                                                                                             |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`, `tagline`, `title`, `description` | The name beside the logo, the `<title>` fallback, and the default meta description.                                                                                      |
| `siteUrl`                                 | The origin every canonical URL, sitemap entry and social card is built from. Set it before you publish.                                                                  |
| `authorName`, `email`                     | The person behind the site, and the address the about, contact and privacy pages print.                                                                                  |
| `language`, `locale`                      | `lang` on `<html>` and `og:locale`.                                                                                                                                      |
| `socialImage`, `publisherLogo`            | The share card and the logo in structured data. Both must be raster files in `public/`.                                                                                  |
| `themeColor`                              | The page background in each mode, for the browser chrome and the web manifest. Keep in step with `--background` in `global.css`.                                         |
| `defaultColorMode`                        | What a first-time visitor gets: `"light"`, `"dark"`, or `"system"`. The Dark / Light button in the footer and the phone menu overrides it, and the choice is remembered. |
| `socials`                                 | Links listed in the footer and on the contact page. Each is a `label` and an `href`.                                                                                     |

The header links are `primaryNavigation` at the bottom of the same file. On phones they move into a full-screen menu, along with a link to the wall, the email address, `socials` and the Dark / Light button.

## Photographs

Photographs live in [`src/content/photos`](./src/content/photos), and [`src/content/photos.yaml`](./src/content/photos.yaml) lists them in the order the wall shows them:

```yaml
- id: nyhavn
  src: ./photos/nyhavn.webp
  alt: 'Three narrow houses in pink, orange and brick red, side by side.'
  caption: 'Nyhavn, Copenhagen'
```

| Field     | What it does                                                                                                     |
| --------- | ---------------------------------------------------------------------------------------------------------------- |
| `id`      | A unique name. It is the photograph's link, as in `/#nyhavn`, and what the about page refers to its portrait by. |
| `src`     | The file, relative to `photos.yaml`. JPEG, PNG, WebP and AVIF all work.                                          |
| `alt`     | What the photograph shows, for screen readers and search engines. Required.                                      |
| `caption` | Optional. One line under the photograph in the viewer.                                                           |
| `hidden`  | Optional. `true` keeps the photograph off the wall without deleting the entry.                                   |

To reorder the wall, move entries up or down the list. Export at around 2400 pixels on the long edge: Astro makes every smaller size the wall needs, and the viewer never serves more than 2400. The colours shown while a photograph loads are read from the file at build time, so there is nothing to set.

## The wall and its slider

Visitors change the size of the photographs with the slider in the header, or by pinching it on a touch screen. Each stop is a number of columns. `grid` in `site.ts` sets the range at each screen width:

```ts
grid: {
  tiers: [
    { minWidth: 0, min: 2, max: 5, initial: 2 },
    { minWidth: 640, min: 2, max: 7, initial: 3 },
    { minWidth: 1024, min: 2, max: 10, initial: 4 },
    { minWidth: 1600, min: 2, max: 12, initial: 4 },
  ],
  remember: true,
},
```

Each tier applies from `minWidth` pixels up. `min` and `max` are the two ends of the slider, and `initial` is the count a first-time visitor sees. Add or remove tiers freely. With `remember: true` the visitor's choice is kept in their browser, separately for each tier, so a phone and a desktop each keep their own.

For a fixed wall, remove the `<SizeControl />` line from [`src/pages/index.astro`](./src/pages/index.astro) and give `min`, `max` and `initial` the same number.

The gap between photographs shrinks as the columns increase. It is the `--gap` line on `.wall` in [`src/styles/global.css`](./src/styles/global.css).

The zoom between sizes takes `duration` milliseconds, near the top of the script in [`src/components/photos/PhotoGrid.astro`](./src/components/photos/PhotoGrid.astro). Visitors who prefer reduced motion get the new layout at once.

Columns end on one line by cropping each photograph a few percent. The crop is smallest with plenty of photographs: aim for at least four per column at your highest `max`.

## The viewer

The viewer needs no settings. It shows the photographs in `photos.yaml` order with their captions, and its button labels are in [`strings.ts`](./src/config/strings.ts). To drop the caption for one photograph, leave `caption` out of its entry.

## About page

[`src/config/about.ts`](./src/config/about.ts):

| Setting    | What it does                                                                               |
| ---------- | ------------------------------------------------------------------------------------------ |
| `portrait` | The `id` of a photograph in `photos.yaml`, shown beside the text. `null` leaves it out.    |
| `bio`      | Paragraphs of text, in order.                                                              |
| `lists`    | Short lists under the bio, such as clients or exhibitions. Each has a `title` and `items`. |

## Contact page

[`src/config/contact.ts`](./src/config/contact.ts):

```ts
export const contact = {
  intro: 'For commissions, prints and everything else, write to me. Replies within three days.',
  location: 'Lisbon, Portugal',
  action: 'https://formspree.io/f/your-id',
  method: 'post',
};
```

The form posts `name`, `email` and `message` to `action`: a Formspree endpoint, a Netlify function, anything that takes a POST. With no `action` the form still renders so the page can be seen as it will look, but the submit is disabled and points at the email address instead.

## Logo

The logo is the mark in [`src/assets/logo.svg`](./src/assets/logo.svg) beside `siteConfig.name`. Replace the SVG with your own mark at any aspect ratio. Flat black or white fills are stripped so the mark takes the text colour in both modes; any other colour is kept.

Replace `public/favicon.svg`, `public/apple-touch-icon.png`, `public/icon-192.png` and `public/icon-512.png` to match.

## Fonts

Overused Grotesk is self-hosted in `public/fonts/overused-grotesk` and declared at the top of [`src/styles/global.css`](./src/styles/global.css). To use another font, add its files beside it, change the `@font-face` rule and `--font-sans`, and update the preload in [`src/layouts/BaseLayout.astro`](./src/layouts/BaseLayout.astro).

Type sizes are `--text` (12px, used everywhere) and `--text-copy` (13px, for running text on the about, contact and privacy pages). Below 640px they become 14px and 16px, in the media query under the tokens. Keep `--text-copy` at 16px or more there, or iOS zooms the page when a form field is tapped.

## Colours

The palette is a handful of tokens at the top of `global.css`, set once for light mode in `:root` and again for dark mode in `:root[data-theme="dark"]`:

| Token                | What it colours                                               |
| -------------------- | ------------------------------------------------------------- |
| `--background`       | The page, the header and the viewer.                          |
| `--foreground`       | Text, the slider dot and focus outlines.                      |
| `--muted-foreground` | Labels, captions, the counter and the footer.                 |
| `--line`             | Underlines and form rules.                                    |
| `--tile`             | The placeholder if a photograph's own colours cannot be read. |

## Text

Every label the theme prints itself, such as page titles and the viewer buttons, is in [`src/config/strings.ts`](./src/config/strings.ts).
