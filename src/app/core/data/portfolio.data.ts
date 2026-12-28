import {
  ContactChannel,
  EducationItem,
  NavItem,
  PersonalProfile,
} from '../models/portfolio.model';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'inicio', label: 'Inicio', fragment: 'inicio' },
  { id: 'sobre-mi', label: 'Sobre mí', fragment: 'sobre-mi' },
  { id: 'tecnologias', label: 'Tecnologías', fragment: 'tecnologias' },
  { id: 'proyectos', label: 'Proyectos', fragment: 'proyectos' },
  { id: 'experiencia', label: 'Experiencia', fragment: 'experiencia' },
  { id: 'educacion', label: 'Educación', fragment: 'educacion' },
  { id: 'contacto', label: 'Contacto', fragment: 'contacto' },
];

export const PERSONAL_PROFILE: PersonalProfile = {
  fullName: 'Manuel Fabrizzio Risco Gil',
  shortName: 'Manuel Risco',
  initials: 'MR',
  roleTitle: 'Desarrollador de Software',
  profession: 'Estudiante de Ingeniería de Sistemas Computacionales',
  university: 'Universidad Privada del Norte (UPN)',
  academicStatus: 'Noveno ciclo culminado, próximo a cursar el décimo ciclo.',
  location: 'Lima, Perú',
  complementaryEducation:
    'Full Stack Developer — Egg Technology, programa de 535 horas en colaboración con BID y MTPE.',
  heroGreeting: 'Hola, soy Manuel Fabrizzio Risco Gil.',
  heroDescription:
    'Transformo ideas y problemas reales en soluciones de software. Desarrollo aplicaciones web, automatizo procesos empresariales e implemento soluciones tecnológicas orientadas a mejorar la gestión y eficiencia de las organizaciones.',
  aboutParagraphs: [
    'Soy estudiante de Ingeniería de Sistemas Computacionales en la Universidad Privada del Norte (UPN), con el noveno ciclo culminado y próximo a cursar el décimo ciclo, complementado con una formación intensiva de 535 horas en Egg Technology (BID y MTPE).',
    'Mi trayectoria práctica abarca el desarrollo de aplicaciones web empresariales, la integración de soluciones internas con sistemas ERP corporativos, la automatización de procesos operativos y la administración y modelado de bases de datos relacionales.',
    'Me enfoco en construir sistemas eficientes, seguros y escalables, prestando especial atención a la arquitectura de software, la calidad del código, el procesamiento documental y la experiencia del usuario final.',
  ],
  aboutHighlights: [
    {
      label: 'Formación universitaria',
      value: 'UPN · 9.º ciclo culminado',
      detail: 'Ingeniería de Sistemas Computacionales · Tercio Superior en el 70% de los ciclos.',
      icon: 'graduation-cap',
    },
    {
      label: 'Experiencia profesional',
      value: 'Entornos empresariales y ERP',
      detail: 'Prácticas en Tecnofilm S.A.C., Kamary Médical S.A.C. y ONG ZUMATE.',
      icon: 'briefcase',
    },
    {
      label: 'Proyectos desarrollados',
      value: '4 sistemas documentados',
      detail: 'E-commerce comercial, alertas ERP/CLI, gestión documental y visión por computadora.',
      icon: 'folder-code',
    },
    {
      label: 'Tecnologías principales',
      value: 'Backend, Frontend y Datos',
      detail: 'Java, Spring Boot, PHP, Python, Angular, TypeScript y bases de datos SQL.',
      icon: 'layers',
    },
  ],
  cvPath: '/documents/cv-manuel-risco.pdf',
  cvFileName: 'cv-manuel-risco.pdf',
};

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    id: 'upn',
    institution: 'Universidad Privada del Norte (UPN)',
    program: 'Ingeniería de Sistemas Computacionales',
    period: 'Marzo 2022 – Julio 2027',
    status: 'Noveno ciclo culminado, próximo a cursar el décimo ciclo.',
    recognition: 'Tercio Superior en el 70% de los ciclos.',
    details: [
      'Formación orientada a arquitectura de software, ingeniería de datos, redes y desarrollo de sistemas empresariales.',
      'Desarrollo de proyectos académicos aplicados a problemas reales de gestión y visión por computadora.',
    ],
  },
  {
    id: 'egg-technology',
    institution: 'Egg Technology — BID & MTPE',
    program: 'Full Stack Developer',
    period: 'Enero 2024 – Diciembre 2024',
    status: 'Programa de 535 horas de formación.',
    details: [
      'Capacitación intensiva en programación orientada a objetos, bases de datos relacionales, APIs REST y desarrollo web.',
      'Trabajo colaborativo y buenas prácticas de control de versiones y entrega de software.',
    ],
  },
];

/**
 * Configuración centralizada de canales de contacto.
 * Reemplaza los valores `displayValue`, `href` y cambia `isPlaceholder` a `false`
 * cuando añadas tus datos de contacto reales.
 */
export const CONTACT_CONFIG = {
  headline: '¿Tienes un proyecto en mente o quieres conversar sobre tecnología? Hablemos.',
  subtitle:
    'Disponible para oportunidades como Desarrollador de Software, integración de sistemas y proyectos web empresariales.',
  channels: [
    {
      id: 'email',
      label: 'Correo electrónico',
      displayValue: 'correo-pendiente@ejemplo.com',
      href: 'mailto:correo-pendiente@ejemplo.com',
      icon: 'mail',
      isPlaceholder: true,
      actionLabel: 'Enviar correo',
      helperText: 'Configurar correo real en src/app/core/data/portfolio.data.ts',
    },
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/usuario-pendiente',
      href: '#',
      icon: 'github',
      isPlaceholder: true,
      actionLabel: 'Abrir GitHub',
      helperText: 'Configurar perfil real de GitHub en portfolio.data.ts',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/perfil-pendiente',
      href: '#',
      icon: 'linkedin',
      isPlaceholder: true,
      actionLabel: 'Abrir LinkedIn',
      helperText: 'Configurar perfil real de LinkedIn en portfolio.data.ts',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      displayValue: '+51 9XX XXX XXX (por configurar)',
      href: '#',
      icon: 'message-circle',
      isPlaceholder: true,
      actionLabel: 'Abrir WhatsApp',
      helperText: 'Configurar enlace wa.me real en portfolio.data.ts',
    },
  ] satisfies ContactChannel[],
};
