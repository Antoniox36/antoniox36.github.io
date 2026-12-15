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
    'Estudiante y desarrollador de software. Exploro la intersección entre programación, datos y tecnología.',
  github: 'Ver mi perfil en GitHub',
  projects: 'Proyectos',
  technologies: 'Tecnologías',
  workspace: 'Espacio de trabajo digital',
  developer: 'Desarrollador de software',
  heroFirst: 'Construyo sistemas.',
  heroSecond: 'Resuelvo problemas.',
  explore: 'Explorar proyectos',
  selectedWork: 'Trabajo seleccionado',
  projectHeading: 'Ideas convertidas en software.',
  projectDescription:
    'Una selección de proyectos que refleja mi experiencia construyendo soluciones tecnológicas.',
  repository: 'Ver repositorio',
  toolkit: 'Herramientas de trabajo',
  toolkitHeading: 'Tecnologías que utilizo.',
  toolkitDescription:
    'Herramientas y lenguajes que forman parte de mis proyectos y mi aprendizaje.',
  terminal: 'Terminal interactiva',
  terminalHint: 'Selecciona un comando para explorar.',
  conceptual: 'Visualización conceptual',
  realInterface: 'Interfaz del proyecto',
  footer: 'Diseñado y desarrollado por Antonio Ramos.',
  backTop: 'Volver arriba',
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
      'Student and software developer. I explore the intersection of programming, data and technology.',
    github: 'View my GitHub profile',
    projects: 'Projects',
    technologies: 'Technologies',
    workspace: 'Digital workspace',
    developer: 'Software developer',
    heroFirst: 'I build systems.',
    heroSecond: 'I solve problems.',
    explore: 'Explore projects',
    selectedWork: 'Selected work',
    projectHeading: 'Ideas turned into software.',
    projectDescription:
      'A selection of projects reflecting my experience building technology solutions.',
    repository: 'View repository',
    toolkit: 'Development toolkit',
    toolkitHeading: 'Technologies I use.',
    toolkitDescription: 'Tools and languages that are part of my projects and learning journey.',
    terminal: 'Interactive terminal',
    terminalHint: 'Select a command to explore.',
    conceptual: 'Conceptual visualization',
    realInterface: 'Project interface',
    footer: 'Designed and developed by Antonio Ramos.',
    backTop: 'Back to top',
  },
} satisfies Record<Locale, Record<keyof typeof es, string>>;
