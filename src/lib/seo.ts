import { site, displayName, absoluteUrl, hasSiteUrl, activeChannels } from '../data/site';

type JsonLd = Record<string, unknown>;

const personId = () => absoluteUrl('/#person');

/** Person + WebSite graph. Properties that would require invented data are omitted. */
export function siteGraph(): JsonLd[] {
  const sameAs = activeChannels.filter((c) => c.id !== 'email').map((c) => c.href);
  const graph: JsonLd[] = [];

  if (site.person.name) {
    graph.push({
      '@type': 'Person',
      '@id': personId(),
      name: site.person.name,
      alternateName: site.person.handle || undefined,
      jobTitle: site.person.jobTitle,
      description: site.person.description,
      url: absoluteUrl('/'),
      email: site.email ? `mailto:${site.email}` : undefined,
      sameAs: sameAs.length ? sameAs : undefined,
    });
  }

  if (hasSiteUrl) {
    graph.push({
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      url: absoluteUrl('/'),
      name: `${displayName} — ${site.seo.title}`,
      description: site.person.description,
      inLanguage: site.locale,
      publisher: site.person.name ? { '@id': personId() } : undefined,
    });
  }

  return graph;
}

export function creativeWork(input: { name: string; description: string; path: string; keywords: string[] }): JsonLd {
  return {
    '@type': 'CreativeWork',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    keywords: input.keywords.join(', '),
    creator: site.person.name ? { '@id': personId() } : undefined,
  };
}

export function toJsonLd(graph: JsonLd[]): string | undefined {
  if (!graph.length) return undefined;
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
