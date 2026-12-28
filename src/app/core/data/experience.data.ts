import { ExperienceItem } from '../models/portfolio.model';

export const EXPERIENCE_ITEMS: readonly ExperienceItem[] = [
  {
    id: 'tecnofilm',
    company: 'Tecnofilm S.A.C.',
    role: 'Practicante de Sistemas',
    period: 'Julio 2026 – Actualidad',
    location: 'Lima, Perú',
    isCurrent: true,
    responsibilities: [
      'Desarrollo y mantenimiento de aplicaciones web internas con Angular y PHP.',
      'Integración de aplicaciones con el ERP corporativo.',
      'Desarrollo de sistemas de monitoreo y alertas automáticas de stock.',
      'Diseño de consultas y Stored Procedures en Microsoft SQL Server.',
      'Elaboración de reportes Excel.',
      'Soporte técnico, capacitación a usuarios clave y resolución de incidencias.',
    ],
    technologies: ['Angular', 'PHP', 'Microsoft SQL Server', 'Integración ERP', 'Excel Reports'],
  },
  {
    id: 'kamary-medical',
    company: 'Kamary Médical S.A.C.',
    role: 'Practicante de Asuntos Regulatorios',
    period: 'Julio 2025 – Enero 2026',
    location: 'Lima, Perú',
    responsibilities: [
      'Gestión y actualización de bases de datos y registros regulatorios.',
      'Automatización de plantillas.',
      'Elaboración de reportes técnicos estructurados.',
    ],
    technologies: ['Bases de Datos', 'Automatización de Plantillas', 'Reportes Técnicos'],
  },
  {
    id: 'ong-zumate',
    company: 'ONG ZUMATE',
    role: 'Practicante de Sistemas',
    period: 'Septiembre 2024 – Diciembre 2024',
    location: 'Lima, Perú',
    responsibilities: [
      'Desarrollo de página web institucional con Angular y PHP.',
      'Modelado e implementación de bases de datos relacionales en MySQL.',
      'Control de versiones mediante Git.',
    ],
    technologies: ['Angular', 'PHP', 'MySQL', 'Git'],
  },
];
