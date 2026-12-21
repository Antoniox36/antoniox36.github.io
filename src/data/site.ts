import type { SiteConfig } from '../types/site';

export const siteConfig = {
  name: 'Developer Portfolio',
  author: 'Antonio Ramos',
  description:
    'Portafolio de Antonio Ramos. Desarrollo de software, ingeniería de datos, electrónica y proyectos tecnológicos.',
  defaultLocale: 'es',
  links: {
    email: 'oscarantoniox36@gmail.com',
    github: 'https://github.com/Antoniox36',
  },
} as const satisfies SiteConfig;
