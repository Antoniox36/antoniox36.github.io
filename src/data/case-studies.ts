import type { ProjectId } from '../types/project';
import type { CaseStudy } from '../types/case-study';

const text = (es: string, en: string) => ({ es, en });

export const caseStudies: Record<ProjectId, CaseStudy> = {
  prevex: {
    overview: text(
      'Sistema modular para administrar la prevención de riesgos laborales mediante una aplicación web de ejecución local.',
      'A modular occupational risk management system delivered as a locally hosted web application.',
    ),
    problem: text(
      'La información sobre riesgos, inspecciones y acciones correctivas necesita mantenerse organizada y relacionada.',
      'Risk assessments, inspections and corrective actions require organized and connected records.',
    ),
    solution: text(
      'Una plataforma centralizada con persistencia local, control de acceso y generación de reportes.',
      'A centralized platform with local persistence, access control and report generation.',
    ),
    metrics: [
      { value: '11', label: text('Módulos', 'Modules') },
      { value: '15', label: text('Tablas', 'Tables') },
      { value: '23', label: text('Relaciones', 'Relationships') },
      { value: '2', label: text('Roles', 'Roles') },
    ],
    features: [
      {
        title: text('Gestión de riesgos', 'Risk management'),
        description: text(
          'Evaluación y clasificación de riesgos laborales.',
          'Assessment and classification of occupational risks.',
        ),
      },
      {
        title: text('Inspecciones', 'Inspections'),
        description: text(
          'Programación de inspecciones y registro de hallazgos.',
          'Inspection scheduling and findings management.',
        ),
      },
      {
        title: text('Medidas correctivas', 'Corrective actions'),
        description: text(
          'Seguimiento de acciones hasta su verificación y cierre.',
          'Action tracking through verification and closure.',
        ),
      },
      {
        title: text('Reportes', 'Reporting'),
        description: text(
          'Exportación de información a PDF y Excel.',
          'Information export to PDF and Excel.',
        ),
      },
    ],
    architecture: [
      {
        name: 'HTML / CSS / JavaScript',
        description: text('Interfaz web', 'Web interface'),
      },
      {
        name: 'Waitress / Flask',
        description: text('Servidor y aplicación', 'Server and application'),
      },
      {
        name: 'SQLAlchemy',
        description: text('Acceso a datos', 'Data access'),
      },
      {
        name: 'SQLite',
        description: text('Persistencia local', 'Local persistence'),
      },
    ],
  },

  atenea: {
    overview: text(
      'Plataforma académica de escritorio para organizar tutorías y facilitar el seguimiento educativo.',
      'A desktop academic platform for organizing tutoring and educational tracking.',
    ),
    problem: text(
      'La gestión dispersa de sesiones, recursos y asistencias dificulta el seguimiento académico.',
      'Scattered session, resource and attendance records complicate academic tracking.',
    ),
    solution: text(
      'Una aplicación con interfaces diferenciadas por rol y almacenamiento relacional centralizado.',
      'An application with role-specific interfaces and centralized relational storage.',
    ),
    metrics: [
      { value: '3', label: text('Roles', 'Roles') },
      { value: '15', label: text('Tablas', 'Tables') },
      { value: '9', label: text('Migraciones', 'Migrations') },
    ],
    features: [
      {
        title: text('Ágoras', 'Academic groups'),
        description: text(
          'Organización de grupos y participantes.',
          'Organization of groups and participants.',
        ),
      },
      {
        title: text('Seguimiento académico', 'Academic tracking'),
        description: text(
          'Registro de sesiones, asistencias y entregas.',
          'Session, attendance and submission records.',
        ),
      },
      {
        title: text('Recursos y mensajes', 'Resources and messages'),
        description: text(
          'Intercambio de materiales y comunicación académica.',
          'Learning materials and academic communication.',
        ),
      },
      {
        title: text('Analítica', 'Analytics'),
        description: text(
          'Visualización de indicadores académicos.',
          'Visualization of academic indicators.',
        ),
      },
    ],
    architecture: [
      {
        name: 'PySide6',
        description: text('Interfaz gráfica', 'Graphical interface'),
      },
      {
        name: 'Controllers',
        description: text('Lógica y validación', 'Logic and validation'),
      },
      {
        name: 'Database / Security',
        description: text('Datos y acceso', 'Data and access'),
      },
      {
        name: 'MySQL',
        description: text('Base relacional', 'Relational database'),
      },
    ],
  },

  airecentinela: {
    overview: text(
      'Estación ambiental que integra adquisición de datos, análisis de anomalías y visualización de mediciones.',
      'An environmental station integrating data acquisition, anomaly analysis and measurement visualization.',
    ),
    problem: text(
      'Las mediciones ambientales aisladas pueden resultar difíciles de interpretar.',
      'Isolated environmental measurements can be difficult to interpret.',
    ),
    solution: text(
      'Integración de sensores, procesamiento en Python y una interfaz de monitoreo ambiental.',
      'Integration of sensors, Python processing and an environmental monitoring interface.',
    ),
    metrics: [
      { value: '2', label: text('Sensores', 'Sensors') },
      { value: '5', label: text('Variables ambientales', 'Environmental variables') },
      { value: '3', label: text('Perfiles de uso', 'Usage profiles') },
    ],
    features: [
      {
        title: text('Adquisición de datos', 'Data acquisition'),
        description: text(
          'Recepción y validación de mediciones mediante comunicación serial.',
          'Reception and validation of measurements through serial communication.',
        ),
      },
      {
        title: text('Detección de anomalías', 'Anomaly detection'),
        description: text(
          'Análisis de patrones mediante Isolation Forest.',
          'Pattern analysis using Isolation Forest.',
        ),
      },
      {
        title: text('Visualización', 'Visualization'),
        description: text(
          'Panel gráfico de mediciones ambientales.',
          'Graphical dashboard for environmental measurements.',
        ),
      },
      {
        title: text('Historial', 'History'),
        description: text(
          'Persistencia de mediciones y comparación de sesiones.',
          'Measurement persistence and session comparison.',
        ),
      },
    ],
    architecture: [
      {
        name: 'CCS811 / BME280',
        description: text('Sensores ambientales', 'Environmental sensors'),
      },
      {
        name: 'Arduino / C++',
        description: text('Adquisición', 'Acquisition'),
      },
      {
        name: 'Python / Isolation Forest',
        description: text('Procesamiento', 'Processing'),
      },
      {
        name: 'PyQt6 / Matplotlib',
        description: text('Visualización', 'Visualization'),
      },
    ],
  },
};
