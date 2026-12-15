import { siteConfig } from '../data/site';
import type { Locale } from '../types/site';

const es = {
  title: 'Portafolio de desarrollo',
  description: siteConfig.description,
  navigation: 'Navegación principal',
  home: 'Inicio',
  skip: 'Saltar al contenido',
  theme: 'Tema',
  system: 'Automático',
  light: 'Claro',
  dark: 'Oscuro',
  introduction:
    'Estudiante y desarrollador de software. Estoy preparando un espacio para compartir mis proyectos, habilidades y trayectoria.',
  github: 'Ver mi perfil en GitHub',
};

export const ui = {
  es,
  en: {
    title: 'Developer Portfolio',
    description:
      'Antonio Ramos, student and software developer. Explore my projects, skills and background.',
    navigation: 'Main navigation',
    home: 'Home',
    skip: 'Skip to content',
    theme: 'Theme',
    system: 'Automatic',
    light: 'Light',
    dark: 'Dark',
    introduction:
      'Student and software developer. I am building a space to share my projects, skills and background.',
    github: 'View my GitHub profile',
  },
} satisfies Record<Locale, Record<keyof typeof es, string>>;
