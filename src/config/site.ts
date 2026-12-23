export const siteConfig = {
  name: 'Unframed',
  tagline: 'Buildings, one at a time',
  title: 'Unframed - A minimal photography portfolio theme for Astro',
  description:
    'A free, minimal Astro portfolio theme for photographers: one masonry wall of photographs that zooms from a few large pictures to many small ones, and a quiet full-screen viewer.',
  siteUrl: 'https://unframed.xocoweb.workers.dev',
  authorName: 'Andrei Alba',
  email: 'hello@example.com',
  language: 'en',
  locale: 'en_GB',
  /** The fallback share card, a raster file in `public/`. */
  socialImage: '/og-image.png',
  /** The logo in structured data. Must be a raster file in `public/`. */
  publisherLogo: '/icon-512.png',
  /** Keep in step with `--background` in `global.css`. */
  themeColor: { light: '#fafaf9', dark: '#111111' },
  /** "system" follows the operating system. A visitor's own choice overrides it. */
  defaultColorMode: 'light' as 'light' | 'dark' | 'system',

  /**
   * The wall. Each tier applies from `minWidth` (px) up. Visitors slide between
   * `min` and `max` columns; `initial` is what a first-time visitor sees.
   */
  grid: {
    tiers: [
      { minWidth: 0, min: 2, max: 5, initial: 2 },
      { minWidth: 640, min: 2, max: 7, initial: 3 },
      { minWidth: 1024, min: 2, max: 10, initial: 4 },
      { minWidth: 1600, min: 2, max: 12, initial: 4 },
    ],
    /** Remember the visitor's choice between visits. */
    remember: true,
  },

  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'Are.na', href: '#' },
  ],
};

export const primaryNavigation = [
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];
