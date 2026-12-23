export const site = {
  person: {
    name: 'ju7lol',
    jobTitle: 'Desarrollador de software',
    description:
      'Desarrollador independiente que diseña y desarrolla sitios web, aplicaciones web y productos digitales que combinan funcionalidad, tecnología y creatividad.',
  },
  url: 'https://ju7lol.github.io',
  locale: 'es',
  ogLocale: 'es_LA',
  seo: {
    title: 'Desarrollador independiente y creador',
    ogImage: '/og.png',
    ogImageAlt: 'Ideas hechas experiencias digitales: portafolio de un desarrollador independiente y creador.',
  },
  email: 'ju7lol@outlook.com',
  github: 'https://github.com/ju7lol',
};

export const displayName = site.person.name;

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

export interface ContactChannel {
  id: 'email' | 'github';
  label: string;
  href: string;
  display: string;
}

export const channels: ContactChannel[] = [
  { id: 'email', label: 'Correo', href: `mailto:${site.email}`, display: site.email },
  { id: 'github', label: 'GitHub', href: site.github, display: 'github.com/ju7lol' },
];
