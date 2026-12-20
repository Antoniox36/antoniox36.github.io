import type { LocalizedText } from '../types/project';

interface Profile {
  heading: LocalizedText;
  introduction: LocalizedText;
  approach: LocalizedText;
  milestones: readonly { stage: LocalizedText; title: LocalizedText; description: LocalizedText }[];
}

export const profile = {
  heading: { es: 'Aprender, conectar y construir.', en: 'Learn, connect and build.' },
  introduction: {
    es: 'Soy Antonio Ramos, estudiante de Ingeniería en Sistemas y Redes Informáticas en la Universidad Gerardo Barrios, en San Miguel, El Salvador. Me interesa conectar software, datos e infraestructura para resolver problemas concretos.',
    en: 'I am Antonio Ramos, a Systems and Computer Networks Engineering student at Universidad Gerardo Barrios in San Miguel, El Salvador. I am interested in connecting software, data and infrastructure to solve practical problems.',
  },
  approach: {
    es: 'Trabajo con una estructura modular y avances por fases. Utilizo herramientas de IA como apoyo al desarrollo y reviso la lógica, la integración y los resultados mediante pruebas. En proyectos de equipo, participo en la coordinación, la revisión del conjunto y la preparación de entregas.',
    en: 'I work with a modular structure and phased progress. I use AI tools to support development and review logic, integration and results through testing. In team projects, I help coordinate work, review the overall system and prepare deliverables.',
  },
  milestones: [
    {
      stage: { es: 'Base técnica', en: 'Technical foundation' },
      title: {
        es: 'Infraestructura y servicios informáticos',
        en: 'IT infrastructure and services',
      },
      description: {
        es: 'Bachillerato técnico en infraestructura tecnológica y servicios informáticos, con formación en Cisco IT Essentials.',
        en: 'Technical secondary education in technology infrastructure and IT services, with training in Cisco IT Essentials.',
      },
    },
    {
      stage: { es: 'Formación universitaria', en: 'University studies' },
      title: { es: 'Sistemas y redes informáticas', en: 'Systems and computer networks' },
      description: {
        es: 'Estudios de Ingeniería en la Universidad Gerardo Barrios. Segundo año completado en diciembre de 2026.',
        en: 'Engineering studies at Universidad Gerardo Barrios. Second year completed in December 2026.',
      },
    },
    {
      stage: { es: 'Aprendizaje aplicado', en: 'Applied learning' },
      title: { es: 'Proyectos académicos y personales', en: 'Academic and personal projects' },
      description: {
        es: 'Aprendizaje mediante sistemas de tutorías, prevención de riesgos, monitoreo ambiental y aplicaciones Android. Los casos de estudio muestran el alcance de cada proyecto.',
        en: 'Learning through tutoring systems, risk prevention, environmental monitoring and Android applications. The case studies describe the scope of each project.',
      },
    },
  ],
} satisfies Profile;
