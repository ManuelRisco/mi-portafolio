import { SkillCategory } from '../models/portfolio.model';

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend y lenguajes',
    subtitle: 'APIs REST, lógica empresarial, procesos CLI y automatización.',
    items: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Spring Boot', iconKey: 'spring-boot' },
      { name: 'PHP', iconKey: 'php' },
      { name: 'Python', iconKey: 'python' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces web modernas, tipado estricto y diseño responsivo.',
    items: [
      { name: 'Angular', iconKey: 'angular' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'databases',
    title: 'Bases de datos',
    subtitle: 'Modelado relacional, Stored Procedures, indexación FULLTEXT y optimización.',
    items: [
      { name: 'Microsoft SQL Server', iconKey: 'sql-server' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MariaDB', iconKey: 'mariadb' },
    ],
  },
  {
    id: 'vision-docs',
    title: 'Visión por computadora y procesamiento documental',
    subtitle: 'Extracción de texto, OCR en español y análisis visual aplicado.',
    items: [
      { name: 'PyTorch', iconKey: 'pytorch' },
      { name: 'OpenCV', iconKey: 'opencv' },
      { name: 'Tesseract OCR', iconKey: 'tesseract' },
      { name: 'Apache Tika', iconKey: 'apache-tika' },
      { name: 'CUDA', iconKey: 'cuda' },
    ],
  },
  {
    id: 'devops-qa',
    title: 'DevOps, testing y calidad',
    subtitle: 'Contenedores, automatización de builds, pruebas y control de calidad.',
    items: [
      { name: 'Docker', iconKey: 'docker' },
      { name: 'Gradle', iconKey: 'gradle' },
      { name: 'Maven', iconKey: 'maven' },
      { name: 'Git', iconKey: 'git' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'JUnit 5', iconKey: 'junit' },
      { name: 'Vitest', iconKey: 'vitest' },
      { name: 'JMeter', iconKey: 'jmeter' },
    ],
  },
];
