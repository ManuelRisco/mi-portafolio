export interface NavItem {
  id: string;
  label: string;
  fragment: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
  detail: string;
  icon: 'graduation-cap' | 'briefcase' | 'folder-code' | 'layers';
}

export interface PersonalProfile {
  fullName: string;
  shortName: string;
  initials: string;
  roleTitle: string;
  profession: string;
  university: string;
  academicStatus: string;
  location: string;
  complementaryEducation: string;
  heroGreeting: string;
  heroDescription: string;
  aboutParagraphs: string[];
  aboutHighlights: AboutHighlight[];
  cvPath: string;
  cvFileName: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  status: string;
  recognition?: string;
  details: string[];
}

export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin' | 'whatsapp';
  label: string;
  displayValue: string;
  href: string;
  icon: 'mail' | 'github' | 'linkedin' | 'message-circle';
  isPlaceholder: boolean;
  actionLabel: string;
  helperText: string;
}

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  variant: 'info' | 'success' | 'warning';
}
