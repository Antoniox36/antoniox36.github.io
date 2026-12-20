import type { Project } from '../types/project';

export const projects = [
  {
    id: 'prevex',
    name: 'PREVEX',
    number: '01',
    category: {
      es: 'Software empresarial',
      en: 'Business software',
    },
    description: {
      es: 'Sistema de gestión de seguridad laboral y prevención de riesgos, diseñado para funcionar localmente en Windows.',
      en: 'Occupational safety and risk prevention management system designed to run locally on Windows.',
    },
    technologies: ['Python', 'SQLite', 'Waitress', 'PyInstaller'],
    repository: 'https://github.com/Antoniox36/PREVEX',
    accent: '#5eead4',
  },
  {
    id: 'atenea',
    name: 'Sistema Atenea',
    number: '02',
    category: {
      es: 'Tecnología educativa',
      en: 'Educational technology',
    },
    description: {
      es: 'Plataforma de escritorio para la gestión de tutorías, recursos, sesiones y seguimiento académico.',
      en: 'Desktop platform for tutoring management, resources, sessions and academic tracking.',
    },
    technologies: ['Python', 'PySide6', 'MySQL'],
    repository: 'https://github.com/Antoniox36/sistema_atenea',
    accent: '#d4a76a',
  },
  {
    id: 'airecentinela',
    name: 'AireCentinela AI',
    number: '03',
    category: {
      es: 'Hardware e inteligencia artificial',
      en: 'Hardware and artificial intelligence',
    },
    description: {
      es: 'Sistema de monitoreo ambiental que combina adquisición de datos, visualización y detección de anomalías.',
      en: 'Environmental monitoring system combining data acquisition, visualization and anomaly detection.',
    },
    technologies: ['Arduino', 'C++', 'Python', 'PyQt6', 'Isolation Forest'],
    repository: 'https://github.com/Antoniox36/AireCentinela-AI',
    accent: '#86efac',
  },
  {
    id: 'dexnova',
    name: 'DexNova',
    number: '04',
    category: { es: 'Desarrollo móvil', en: 'Mobile development' },
    description: {
      es: 'Aplicación Android de consulta de datos mediante API. Evolución personal de un proyecto académico, con mejoras de arquitectura, pruebas e interfaz en desarrollo.',
      en: 'An Android application for exploring API data. A personal evolution of an academic project, with ongoing architecture, testing and interface improvements.',
    },
    technologies: ['Android', 'API REST', 'Gradle', 'ADB'],
    repository: null,
    accent: '#dc6262',
  },
] as const satisfies readonly Project[];
