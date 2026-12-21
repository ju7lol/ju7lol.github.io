import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/icons';
import sjsLogo from '../assets/work/sjs/sjs-logo.png';

export interface Experience {
  id: string;
  company: string;
  logo: { src: ImageMetadata; alt: string };
  /** Leave empty until confirmed; empty values are not rendered. */
  period: string;
  items: { label: string; icon: IconName }[];
}

export const experience: Experience[] = [
  {
    id: 'sjs',
    company: 'SJS',
    logo: { src: sjsLogo, alt: 'SJS' },
    period: '', // PLACEHOLDER: e.g. "2024 — 2025"
    items: [
      { label: 'Aplicaciones web', icon: 'apps' },
      { label: 'Sistema de nómina', icon: 'payroll' },
      { label: 'Reconocimiento facial (Face ID)', icon: 'face' },
      { label: 'Página web', icon: 'web' },
    ],
  },
];
