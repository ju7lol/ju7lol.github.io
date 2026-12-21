/**
 * Single source of truth for personal identity, SEO and contact data.
 *
 * Every empty string is a placeholder: it is hidden in production, shown as a dashed
 * slot in `npm run dev`, and reported by the build (see `missingIdentityFields`).
 * Never fill these with sample data — only real information.
 */

export type SocialId = 'github' | 'linkedin' | 'x' | 'instagram' | 'dribbble';

export interface SocialProfile {
  id: SocialId;
  label: string;
  /** Full profile URL, e.g. https://github.com/<user>. */
  url: string;
}

export interface SiteConfig {
  person: {
    /** Full public name. Empty → the provisional `handle` is used as the visible identity. */
    name: string;
    /** Provisional identity (repository / Git handle) used until `name` is set. */
    handle: string;
    jobTitle: string;
    /** One-sentence professional description used for meta description and structured data. */
    description: string;
  };
  /** Production origin without trailing slash, e.g. https://example.com. Enables canonical, OG URLs and sitemap. */
  url: string;
  locale: string;
  /** Open Graph locale, e.g. es_LA. */
  ogLocale: string;
  seo: {
    title: string;
    /** Path inside /public. Only emitted as an absolute URL once `url` is set. */
    ogImage: string;
    ogImageAlt: string;
    /** X / Twitter handle including @, e.g. @username. */
    twitterHandle: string;
  };
  email: string;
  socials: SocialProfile[];
}

export const site: SiteConfig = {
  person: {
    name: '', // PLACEHOLDER: your full name
    handle: 'ju7lol', // PROVISIONAL: from the repository / Git user name
    jobTitle: 'Desarrollador de software',
    description:
      'Desarrollador independiente que diseña y desarrolla sitios web, aplicaciones web y productos digitales que combinan funcionalidad, tecnología y creatividad.',
  },
  url: '', // PLACEHOLDER: production domain, e.g. https://your-domain.com
  locale: 'es',
  ogLocale: 'es_LA',
  seo: {
    title: 'Desarrollador independiente y creador',
    ogImage: '/og.png',
    ogImageAlt: 'Ideas hechas experiencias digitales: portafolio de un desarrollador independiente y creador.',
    twitterHandle: '', // PLACEHOLDER: @handle
  },
  email: 'ju7lol@outlook.com',
  socials: [
    { id: 'github', label: 'GitHub', url: '' }, // PLACEHOLDER
    { id: 'linkedin', label: 'LinkedIn', url: '' }, // PLACEHOLDER
    { id: 'x', label: 'X', url: '' }, // optional
    { id: 'instagram', label: 'Instagram', url: '' }, // optional
    { id: 'dribbble', label: 'Dribbble', url: '' }, // optional
  ],
};

/* -------------------------------------------------------------------------- */

export const displayName = site.person.name || site.person.handle;
export const siteUrl = site.url.replace(/\/$/, '');
export const hasSiteUrl = /^https:\/\/[^\s/]+\.[^\s/]+/.test(siteUrl);

export function absoluteUrl(path: string): string | undefined {
  return hasSiteUrl ? new URL(path, `${siteUrl}/`).toString() : undefined;
}

export interface ContactChannel {
  id: 'email' | SocialId;
  label: string;
  href: string;
  display: string;
  /** Required channels are shown as placeholders in dev until filled. */
  required: boolean;
}

const requiredSocials: SocialId[] = ['github', 'linkedin'];

export const channels: ContactChannel[] = [
  {
    id: 'email',
    label: 'Correo',
    href: site.email ? `mailto:${site.email}` : '',
    display: site.email,
    required: true,
  },
  ...site.socials.map((s) => ({
    id: s.id,
    label: s.label,
    href: s.url,
    display: s.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
    required: requiredSocials.includes(s.id),
  })),
];

export const activeChannels = channels.filter((c) => c.href !== '');
export const pendingChannels = channels.filter((c) => c.href === '' && c.required);

/** Best destination for "Get in touch": email first, then any other configured channel. */
export const primaryContact: ContactChannel | undefined =
  activeChannels.find((c) => c.id === 'email') ?? activeChannels[0];

export function missingIdentityFields(): string[] {
  const missing: string[] = [];
  if (!site.person.name) missing.push('person.name');
  if (!hasSiteUrl) missing.push('url (https production domain)');
  if (!site.email) missing.push('email');
  for (const id of requiredSocials) {
    if (!site.socials.find((s) => s.id === id)?.url) missing.push(`socials.${id}`);
  }
  return missing;
}
