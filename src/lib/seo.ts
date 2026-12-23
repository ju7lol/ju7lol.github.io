import { site, displayName, absoluteUrl } from '../data/site';

type JsonLd = Record<string, unknown>;

const personId = absoluteUrl('/#person');

export function siteGraph(): JsonLd[] {
  return [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.person.name,
      jobTitle: site.person.jobTitle,
      description: site.person.description,
      url: absoluteUrl('/'),
      email: `mailto:${site.email}`,
      sameAs: [site.github],
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      url: absoluteUrl('/'),
      name: `${displayName} — ${site.seo.title}`,
      description: site.person.description,
      inLanguage: site.locale,
      publisher: { '@id': personId },
    },
  ];
}

export function creativeWork(input: { name: string; description: string; path: string; keywords: string[] }): JsonLd {
  return {
    '@type': 'CreativeWork',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    keywords: input.keywords.join(', '),
    creator: { '@id': personId },
  };
}

export function toJsonLd(graph: JsonLd[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
