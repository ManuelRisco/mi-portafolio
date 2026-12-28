import { SkillCategory } from '../models/portfolio.model';

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'web',
    title: 'Aplicaciones Web',
    items: [
      { name: 'Angular', iconKey: 'angular' },
      { name: 'React', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'Spring Boot', iconKey: 'spring-boot' },
      { name: 'Laravel', iconKey: 'laravel' },
    ],
  },
  {
    id: 'databases',
    title: 'Bases de Datos',
    items: [
      { name: 'SQL Server', iconKey: 'sql-server' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
    ],
  },
  {
    id: 'devops-qa',
    title: 'DevOps, Testing & Calidad',
    items: [
      { name: 'Docker', iconKey: 'docker' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub Actions', iconKey: 'github-actions' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'JMeter', iconKey: 'jmeter' },
    ],
  },
];
