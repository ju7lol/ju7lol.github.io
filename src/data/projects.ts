import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/icons';
import roriLogo from '../assets/work/rori/rori-logo.png';

/** Registered illustrative visuals. Add a key here and a matching branch in ProjectVisual.astro. */
export type ProjectVisualKey = 'rori';

export type MediaPlatform = 'web' | 'mobile';

/** An authentic capture of the shipped product. Conceptual mockups never go here. */
export interface ProjectScreenshot {
  platform: MediaPlatform;
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

/** A planned screenshot. Rendered as a labelled slot in dev until a real capture replaces it. */
export interface MediaSlot {
  platform: MediaPlatform;
  label: string;
  /** Suggested location for the real file. */
  file: string;
}

export interface ContributionArea {
  title: string;
  icon: IconName;
  text: string;
  tags: string[];
}

export interface Project {
  slug: string;
  name: string;
  index: string;
  tagline: string;
  summary: string;
  overview: string[];
  role: string;
  contribution: string;
  platforms: string[];
  /** Leave empty until confirmed; empty values are not rendered. */
  period: string;
  /** `plate` is the background color of the original logo artwork, so the logo sits on it seamlessly. */
  logo?: { src: ImageMetadata; alt: string; plate: string };
  /** Pastel aurora tones used for the project stage. */
  palette: [string, string, string];
  highlights: { label: string; icon: IconName }[];
  areas: ContributionArea[];
  stack: { name: string; layer: string }[];
  layers: { name: string; detail: string }[];
  /** Illustrative mockup shown (and labelled "Interface concept") while no real screenshots exist. */
  visual?: ProjectVisualKey;
  screenshots: ProjectScreenshot[];
  mediaSlots: MediaSlot[];
  link?: { href: string; label: string };
}

export const projects: Project[] = [
  {
    slug: 'rori',
    name: 'RORI',
    index: '01',
    tagline: 'Un ecosistema conectado de tecnología residencial.',
    summary: 'Una plataforma digital para la administración residencial y el control de acceso inteligente.',
    overview: [
      'RORI es un ecosistema conectado de tecnología residencial: una plataforma digital para la administración residencial y el control de acceso inteligente.',
      'Reúne la gestión de residencias y membresías, el control de acceso y una aplicación móvil, conectados mediante un backend basado en APIs.',
    ],
    role: 'Diseño y desarrollo',
    contribution:
      'Participé en el diseño y desarrollo de la plataforma, trabajando en el frontend web, el backend en Laravel, la aplicación móvil y las integraciones que los conectan.',
    platforms: ['Plataforma web', 'Aplicación móvil'],
    period: '', // PLACEHOLDER: e.g. "2025 — 2026"
    logo: { src: roriLogo, alt: 'RORI', plate: '#F5F7F6' },
    palette: ['#D9E8FF', '#B6A0FF', '#65C9ED'],
    highlights: [
      { label: 'Gestión residencial', icon: 'home' },
      { label: 'Gestión de usuarios y membresías', icon: 'users' },
      { label: 'Autenticación', icon: 'lock' },
      { label: 'Control de acceso', icon: 'shield' },
      { label: 'Credenciales globales de usuario', icon: 'id' },
      { label: 'Acceso con QR y PIN', icon: 'qr' },
      { label: 'Integración de APIs', icon: 'plug' },
      { label: 'Aplicación móvil', icon: 'mobile' },
    ],
    areas: [
      {
        title: 'Frontend',
        icon: 'web',
        text: 'Interfaces web para la administración residencial, desarrolladas con Vue.',
        tags: ['Vue'],
      },
      {
        title: 'Backend',
        icon: 'server',
        text: 'Arquitectura de servidor y lógica de negocio desarrolladas con Laravel.',
        tags: ['Laravel', 'Bases de datos'],
      },
      {
        title: 'Aplicación móvil',
        icon: 'mobile',
        text: 'Una app móvil multiplataforma desarrollada con Ionic y Capacitor.',
        tags: ['Ionic', 'Capacitor'],
      },
      {
        title: 'Integración de APIs',
        icon: 'plug',
        text: 'APIs que conectan la plataforma web, la app móvil y el backend.',
        tags: ['APIs'],
      },
      {
        title: 'Autenticación',
        icon: 'lock',
        text: 'Autenticación de usuarios en toda la plataforma.',
        tags: ['Usuarios', 'Sesiones'],
      },
      {
        title: 'Control de acceso',
        icon: 'shield',
        text: 'Gestión de accesos para residencias y sus miembros.',
        tags: ['Residencias', 'Membresías'],
      },
      {
        title: 'Credenciales globales',
        icon: 'id',
        text: 'Credenciales de usuario globales compartidas en todo el ecosistema.',
        tags: ['Credenciales'],
      },
      {
        title: 'Acceso con QR y PIN',
        icon: 'qr',
        text: 'Acceso mediante códigos QR y códigos PIN.',
        tags: ['QR', 'PIN'],
      },
    ],
    stack: [
      { name: 'Vue', layer: 'Frontend' },
      { name: 'Ionic', layer: 'Móvil' },
      { name: 'Capacitor', layer: 'Móvil' },
      { name: 'Laravel', layer: 'Backend' },
      { name: 'APIs', layer: 'Integración' },
      { name: 'Bases de datos', layer: 'Datos' },
    ],
    layers: [
      { name: 'Cliente', detail: 'Vue · Ionic · Capacitor' },
      { name: 'Integración', detail: 'APIs' },
      { name: 'Backend', detail: 'Laravel' },
      { name: 'Datos', detail: 'Bases de datos' },
    ],
    visual: 'rori',
    // Add authentic captures here, e.g.:
    // import webAccess from '../assets/work/rori/web-access.png';
    // { platform: 'web', src: webAccess, alt: 'RORI web platform — access control view' }
    screenshots: [],
    mediaSlots: [
      { platform: 'web', label: 'Plataforma web — vista general', file: 'src/assets/work/rori/web-overview.png' },
      { platform: 'web', label: 'Plataforma web — control de acceso', file: 'src/assets/work/rori/web-access.png' },
      { platform: 'mobile', label: 'App móvil — credencial', file: 'src/assets/work/rori/mobile-credential.png' },
      { platform: 'mobile', label: 'App móvil — acceso QR / PIN', file: 'src/assets/work/rori/mobile-access.png' },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const caseStudyPath = (project: Project) => `/work/${project.slug}/`;
