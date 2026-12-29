import {
  ContactChannel,
  EducationItem,
  NavItem,
  PersonalProfile,
} from '../models/portfolio.model';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'educacion', label: 'Educación' },
  { id: 'contacto', label: 'Contacto' },
];

export const PERSONAL_PROFILE: PersonalProfile = {
  fullName: 'Manuel Fabrizzio Risco Gil',
  shortName: 'Manuel Risco',
  roleTitle: 'Ingeniero de Sistemas',
  location: 'Lima, Perú',
  profileImage: '/images/profile/fabrizzio_risco.webp',
  profileImageAlt: 'Fotografía profesional de Manuel Fabrizzio Risco Gil',
  heroGreeting: 'Hola, soy Manuel Fabrizzio Risco Gil.',
  heroDescription:
    'Desarrollo aplicaciones web, automatizo procesos empresariales e integro sistemas orientados a mejorar la eficiencia operativa.',
  aboutParagraphs: [
    'Estudiante de Ingeniería de Sistemas en la Universidad Privada del Norte (9no ciclo culminado), con experiencia en el desarrollo de aplicaciones web, integración con sistemas ERP y administración de bases de datos relacionales.',
    'Me enfoco en construir soluciones claras, mantenibles y escalables para entornos empresariales, automatizando flujos operativos y cuidando la calidad del código.',
  ],
  aboutHighlights: [
    {
      label: 'Formación universitaria',
      value: 'Universidad Privada del Norte',
      detail: '9no ciclo — Ingeniería de Sistemas Computacionales.',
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
      value: '4 sistemas desarrollados',
      detail:
        'Plataforma Web E-commerce y gestión comercial, sistema de notificaciones mediante alertas al stock bajo de los productos y gestión documental.',
      icon: 'folder-code',
    },
  ],
  cvPath: '/documents/CV_Manuel_Risco.pdf',
  cvFileName: 'CV_Manuel_Risco.pdf',
};

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    id: 'upn',
    institution: 'Universidad Privada del Norte (UPN)',
    program: 'Ingeniería de Sistemas Computacionales',
    period: 'Marzo 2022 – Julio 2027',
    status: '9no ciclo culminado',
    logoSrc: '/images/education/logo-upn.webp',
    logoAlt: 'Logo de la Universidad Privada del Norte',
  },
  {
    id: 'egg-technology',
    institution: 'Egg Technology — BID & MTPE',
    program: 'Full Stack Developer',
    period: 'Enero 2024 – Diciembre 2024',
    status: 'Programa de 535 horas',
    logoSrc: '/images/education/logo-egg-technology.svg',
    logoAlt: 'Logo de Egg Technology',
  },
];

export const WHATSAPP_CONFIG = {
    telefono: '51997816290',
    mensaje: 'Hola, vengo de la web y quiero consultar por un servicio.',
}

export const CONTACT_CONFIG = {
  headline: '¿Tienes un proyecto en mente o quieres conversar? Hablemos.',
  channels: [
    {
      id: 'email',
      label: 'Correo electrónico',
      displayValue: 'manuelfabrizzio.risco@gmail.com',
      href: 'mailto:manuelfabrizzio.risco@gmail.com',
      iconKey: 'gmail',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'manuel-fabrizzio-risco-gil',
      href: 'https://www.linkedin.com/in/manuel-fabrizzio-risco-gil-ab5602342/',
      iconKey: 'linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/ManuelRisco',
      href: 'https://github.com/ManuelRisco',
      iconKey: 'github',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      displayValue: '+51 997 816 290',
      href: `https://wa.me/${WHATSAPP_CONFIG.telefono}?text=${encodeURIComponent(WHATSAPP_CONFIG.mensaje)}`,
      iconKey: 'whatsapp',
    },
  ] satisfies ContactChannel[],
};

WHATSAPP_CONFIG.telefono