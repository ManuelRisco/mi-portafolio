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
  x: number;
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

export interface ProjectGalleryItem {
  id: string;
  title: string;
  caption: string;
  moduleLabel: string;
  src: string;
  alt: string;
  isPlaceholder: boolean;
}

export interface ProjectVideoItem {
  id: string;
  title: string;
  description: string;
  src: string;
  poster?: string;
  alt: string;
  durationLabel?: string;
  isPlaceholder: boolean;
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
  architectureType: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  coverImage: string;
  coverIsPlaceholder: boolean;
  coverAlt: string;
  primaryTechnologies: TechBadgeSpec[];
  allTechnologies: TechBadgeSpec[];
  features: ProjectFeature[];
  architectureDiagram: ArchitectureDiagramSpec;
  flowDiagram: FlowDiagramSpec;
  videos: ProjectVideoItem[];
  gallery: ProjectGalleryItem[];
  externalLinks: ProjectExternalLink[];
}
