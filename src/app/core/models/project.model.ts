export interface TechBadgeSpec {
  name: string;
  iconKey: string;
  role?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
  icon: string;
}

export interface ProjectModule {
  name: string;
  layer: string;
  description: string;
}

export type ArchitectureNodeKind =
  | 'client'
  | 'gateway'
  | 'service'
  | 'worker'
  | 'database'
  | 'external';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  kind: ArchitectureNodeKind;
  /** Coordenada X del centro del nodo dentro del viewBox SVG. */
  x: number;
  /** Coordenada Y del centro del nodo dentro del viewBox SVG. */
  y: number;
  width?: number;
  height?: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
  dashed?: boolean;
  labelOffsetX?: number;
  labelOffsetY?: number;
}

export interface ArchitectureDiagramSpec {
  title: string;
  subtitle: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  pendingNotes?: string[];
}

export interface FlowStep {
  step: string;
  title: string;
  actor: string;
  description: string;
  badge?: string;
}

export interface FlowDiagramSpec {
  id: string;
  title: string;
  subtitle: string;
  steps: FlowStep[];
}

export interface ProjectDetailSection {
  id: string;
  title: string;
  badge?: string;
  paragraphs: string[];
  bullets?: string[];
  pendingNote?: string;
}

export interface ProjectGalleryItem {
  id: string;
  title: string;
  caption: string;
  moduleLabel: string;
  src: string;
  alt: string;
  isPlaceholder: boolean;
}

export interface TechnicalDecision {
  title: string;
  context: string;
  decision: string;
  tradeoff?: string;
}

export interface ProjectExternalLink {
  label: string;
  url: string;
  kind: 'github' | 'demo' | 'docs';
  isPlaceholder?: boolean;
}

export interface Project {
  id: string;
  slug: string;
  order: number;
  shortTitle: string;
  title: string;
  category: string;
  summary: string;
  overview: string;
  problem: string;
  objectives: string[];
  solution: string;
  academicCaseStudyNote?: string;
  coverImage: string;
  coverIsPlaceholder: boolean;
  coverAlt: string;
  primaryTechnologies: TechBadgeSpec[];
  allTechnologies: TechBadgeSpec[];
  features: ProjectFeature[];
  architectureSummary: string[];
  architectureDiagram: ArchitectureDiagramSpec;
  modules: ProjectModule[];
  flowDiagrams: FlowDiagramSpec[];
  deepDiveSections: ProjectDetailSection[];
  gallery: ProjectGalleryItem[];
  technicalDecisions: TechnicalDecision[];
  challenges: string[];
  externalLinks: ProjectExternalLink[];
}
