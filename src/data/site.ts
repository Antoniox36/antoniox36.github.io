import type { SiteConfig } from '../types/site';

export const siteConfig = {
  name: 'Developer Portfolio',
  author: 'Antonio Ramos',
  description:
    'Portafolio de Antonio Ramos, estudiante y desarrollador de software. Proyectos, habilidades y trayectoria.',
  defaultLocale: 'es',
  links: {
    github: 'https://github.com/Antoniox36',
  },
} as const satisfies SiteConfig;
