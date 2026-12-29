export interface NavItem {
  id: string;
  label: string;
  fragment: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
  detail: string;
  icon: 'graduation-cap' | 'briefcase' | 'folder-code';
}

export interface PersonalProfile {
  fullName: string;
  shortName: string;
  roleTitle: string;
  location: string;
  profileImage: string;
  profileImageAlt: string;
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
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  status: string;
  iconKey: 'upn' | 'egg';
  logoSrc?: string;
  logoAlt?: string;
}

export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin' | 'whatsapp';
  label: string;
  displayValue: string;
  href: string;
  icon: 'mail' | 'github' | 'linkedin' | 'message-circle';
  isPlaceholder: boolean;
}

export interface AlertModalState {
  title: string;
  description?: string;
  variant: 'info' | 'success' | 'warning';
  confirmLabel?: string;
  actionLabel?: string;
  actionHref?: string;
}
