import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import {
  ArchitectureDiagramSpec,
  ArchitectureNode,
  ArchitectureNodeKind,
} from '../../../core/models/project.model';
import { IconComponent } from '../icon/icon.component';

interface ComputedEdge {
  key: string;
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
  label: string;
  bidirectional: boolean;
}

const DEFAULT_WIDTH = 176;
const DEFAULT_HEIGHT = 66;

const KIND_META: Record<
  ArchitectureNodeKind,
  { badge: string; accent: string }
> = {
  client: { badge: 'Cliente', accent: 'var(--accent-blue)' },
  gateway: { badge: 'Gateway / Seg.', accent: 'var(--accent-violet)' },
  service: { badge: 'Servicio Core', accent: 'var(--accent-violet)' },
  worker: { badge: 'Proceso / Motor', accent: 'var(--accent-blue)' },
  database: { badge: 'Base de Datos', accent: '#10b981' },
  external: { badge: 'Externo', accent: '#f59e0b' },
};

let nextDiagramUid = 1;

@Component({
  selector: 'app-architecture-diagram',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './architecture-diagram.component.html',
})
export class ArchitectureDiagramComponent {
  readonly spec = input.required<ArchitectureDiagramSpec>();
  readonly hoveredNodeId = signal<string | null>(null);

  readonly defaultWidth = DEFAULT_WIDTH;
  readonly defaultHeight = DEFAULT_HEIGHT;

  private readonly uid = `arch-${nextDiagramUid++}`;
  readonly arrowEndId = `${this.uid}-end`;
  readonly arrowEndMutedId = `${this.uid}-end-muted`;

  private readonly nodeMap = computed(() => {
    const map = new Map<string, ArchitectureNode>();
    for (const node of this.spec().nodes) {
      map.set(node.id, node);
    }
    return map;
  });

  readonly computedEdges = computed<ComputedEdge[]>(() => {
    const map = this.nodeMap();
    const list: ComputedEdge[] = [];

    for (const edge of this.spec().edges) {
      const source = map.get(edge.from);
      const target = map.get(edge.to);
      if (!source || !target) {
        continue;
      }

      const geometry = this.computeEdgeGeometry(source, target);
      list.push({
        key: `${edge.from}->${edge.to}`,
        from: edge.from,
        to: edge.to,
        ...geometry,
        label: edge.label ?? '',
        bidirectional: !!edge.bidirectional,
      });
    }
    return list;
  });

  readonly legendItems = computed(() => {
    const presentKinds = new Set(this.spec().nodes.map((node) => node.kind));
    return (Object.keys(KIND_META) as ArchitectureNodeKind[])
      .filter((kind) => presentKinds.has(kind))
      .map((kind) => ({
        label: KIND_META[kind].badge,
        accent: KIND_META[kind].accent,
      }));
  });

  kindAccent(kind: ArchitectureNodeKind): string {
    return KIND_META[kind].accent;
  }

  isEdgeHighlighted(edge: ComputedEdge): boolean {
    const hovered = this.hoveredNodeId();
    if (!hovered) {
      return true;
    }
    return edge.from === hovered || edge.to === hovered;
  }

  isNodeHighlighted(nodeId: string): boolean {
    const hovered = this.hoveredNodeId();
    if (!hovered) {
      return true;
    }
    if (hovered === nodeId) {
      return true;
    }
    return this.computedEdges().some(
      (edge) =>
        (edge.from === hovered && edge.to === nodeId) ||
        (edge.to === hovered && edge.from === nodeId),
    );
  }

  private computeEdgeGeometry(
    source: ArchitectureNode,
    target: ArchitectureNode,
  ): {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    labelX: number;
    labelY: number;
  } {
    const dx = target.x - source.x;
    const dy = target.y - source.y;

    const sw = (source.width ?? DEFAULT_WIDTH) / 2 + 2;
    const sh = (source.height ?? DEFAULT_HEIGHT) / 2 + 2;
    const tw = (target.width ?? DEFAULT_WIDTH) / 2 + 7;
    const th = (target.height ?? DEFAULT_HEIGHT) / 2 + 7;

    if (dx === 0 && dy === 0) {
      return {
        x1: source.x,
        y1: source.y,
        x2: target.x,
        y2: target.y,
        labelX: source.x,
        labelY: source.y,
      };
    }

    const scaleSource = 1 / Math.max(Math.abs(dx) / sw, Math.abs(dy) / sh);
    const scaleTarget = 1 / Math.max(Math.abs(dx) / tw, Math.abs(dy) / th);

    const x1 = Math.round((source.x + dx * scaleSource) * 10) / 10;
    const y1 = Math.round((source.y + dy * scaleSource) * 10) / 10;
    const x2 = Math.round((target.x - dx * scaleTarget) * 10) / 10;
    const y2 = Math.round((target.y - dy * scaleTarget) * 10) / 10;

    return {
      x1,
      y1,
      x2,
      y2,
      labelX: (x1 + x2) / 2,
      labelY: (y1 + y2) / 2,
    };
  }
}
