import { siteConfig } from '@/config/site';

/**
 * Every piece of structured data the site emits. Every URL is absolute,
 * because a crawler has no page to resolve a relative path against.
 */

export type Schema = Record<string, unknown>;

export const absoluteUrl = (path: string) => new URL(path, siteConfig.siteUrl).toString();

const publisherId = absoluteUrl('/#publisher');

const organizationSchema = (): Schema => ({
  '@type': ['Organization', 'ProfessionalService'],
  '@id': publisherId,
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  description: siteConfig.description,
  founder: { '@type': 'Person', name: siteConfig.authorName },
  logo: {
    '@type': 'ImageObject',
    url: absoluteUrl(siteConfig.publisherLogo),
  },
  sameAs: siteConfig.socials.filter((social) => /^https?:\/\//.test(social.href)).map((social) => social.href),
});

export const websiteSchema = (): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  name: siteConfig.name,
  alternateName: siteConfig.tagline,
  url: siteConfig.siteUrl,
  description: siteConfig.description,
  inLanguage: siteConfig.language,
  publisher: organizationSchema(),
});

export const breadcrumbSchema = (trail: { name: string; href: string }[]): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.href),
  })),
});
