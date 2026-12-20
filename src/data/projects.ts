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
    tagline: 'A connected residential technology ecosystem.',
    summary: 'A digital platform for residential administration and smart access control.',
    overview: [
      'RORI is a connected residential technology ecosystem: a digital platform for residential administration and smart access control.',
      'It brings residential and membership management, access control and a mobile application together, connected through an API-driven backend.',
    ],
    role: 'Design & development',
    contribution:
      'I participated in the design and development of the platform, working across the web frontend, the Laravel backend, the mobile application and the integrations that connect them.',
    platforms: ['Web platform', 'Mobile application'],
    period: '', // PLACEHOLDER: e.g. "2025 — 2026"
    logo: { src: roriLogo, alt: 'RORI', plate: '#F5F7F6' },
    palette: ['#D9E8FF', '#B6A0FF', '#65C9ED'],
    highlights: [
      { label: 'Residential management', icon: 'home' },
      { label: 'User and membership management', icon: 'users' },
      { label: 'Authentication', icon: 'lock' },
      { label: 'Access control', icon: 'shield' },
      { label: 'Global user credentials', icon: 'id' },
      { label: 'QR and PIN access', icon: 'qr' },
      { label: 'API integration', icon: 'plug' },
      { label: 'Mobile application', icon: 'mobile' },
    ],
    areas: [
      {
        title: 'Frontend',
        icon: 'web',
        text: 'Web interfaces for residential administration, built with Vue.',
        tags: ['Vue'],
      },
      {
        title: 'Backend',
        icon: 'server',
        text: 'Server-side architecture and business logic built with Laravel.',
        tags: ['Laravel', 'Database systems'],
      },
      {
        title: 'Mobile application',
        icon: 'mobile',
        text: 'A cross-platform mobile app built with Ionic and Capacitor.',
        tags: ['Ionic', 'Capacitor'],
      },
      {
        title: 'API integration',
        icon: 'plug',
        text: 'APIs connecting the web platform, the mobile app and the backend.',
        tags: ['APIs'],
      },
      {
        title: 'Authentication',
        icon: 'lock',
        text: 'User authentication across the platform.',
        tags: ['Users', 'Sessions'],
      },
      {
        title: 'Access control',
        icon: 'shield',
        text: 'Access management for residences and their members.',
        tags: ['Residences', 'Memberships'],
      },
      {
        title: 'Global credentials',
        icon: 'id',
        text: 'Global user credentials shared across the ecosystem.',
        tags: ['Credentials'],
      },
      {
        title: 'QR and PIN access',
        icon: 'qr',
        text: 'Access through QR codes and PIN codes.',
        tags: ['QR', 'PIN'],
      },
    ],
    stack: [
      { name: 'Vue', layer: 'Frontend' },
      { name: 'Ionic', layer: 'Mobile' },
      { name: 'Capacitor', layer: 'Mobile' },
      { name: 'Laravel', layer: 'Backend' },
      { name: 'APIs', layer: 'Integration' },
      { name: 'Database systems', layer: 'Data' },
    ],
    layers: [
      { name: 'Client', detail: 'Vue · Ionic · Capacitor' },
      { name: 'Integration', detail: 'APIs' },
      { name: 'Backend', detail: 'Laravel' },
      { name: 'Data', detail: 'Database systems' },
    ],
    visual: 'rori',
    // Add authentic captures here, e.g.:
    // import webAccess from '../assets/work/rori/web-access.png';
    // { platform: 'web', src: webAccess, alt: 'RORI web platform — access control view' }
    screenshots: [],
    mediaSlots: [
      { platform: 'web', label: 'Web platform — overview', file: 'src/assets/work/rori/web-overview.png' },
      { platform: 'web', label: 'Web platform — access control', file: 'src/assets/work/rori/web-access.png' },
      { platform: 'mobile', label: 'Mobile app — credential', file: 'src/assets/work/rori/mobile-credential.png' },
      { platform: 'mobile', label: 'Mobile app — QR / PIN access', file: 'src/assets/work/rori/mobile-access.png' },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const caseStudyPath = (project: Project) => `/work/${project.slug}/`;
