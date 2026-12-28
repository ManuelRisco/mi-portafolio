import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import {
  ArchitectureDiagramSpec,
  ArchitectureEdge,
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
  dashed: boolean;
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
  template: `
    <div class="surface-card overflow-hidden rounded-2xl">
      <div class="flex flex-col gap-1 border-b border-line bg-surface-secondary px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 class="text-base font-semibold text-ink-primary">{{ spec().title }}</h4>
          <p class="text-xs leading-relaxed text-ink-secondary sm:text-sm">
            {{ spec().subtitle }}
          </p>
        </div>
        <span class="mt-2 inline-flex w-fit items-center gap-1.5 rounded-md border border-line bg-surface-card px-2.5 py-1 font-mono text-[11px] text-ink-secondary sm:mt-0">
          <app-icon name="layers" sizeClass="h-3.5 w-3.5 text-brand-violet" />
          Diagrama interactivo
        </span>
      </div>

      <!-- Lienzo SVG responsive adaptable a Light y Dark Mode -->
      <div class="overflow-x-auto bg-tech-grid p-4 sm:p-6">
        <svg
          [attr.viewBox]="'0 0 ' + spec().viewBoxWidth + ' ' + spec().viewBoxHeight"
          class="mx-auto h-auto w-full min-w-[660px] max-w-4xl select-none"
          role="img"
          [attr.aria-label]="spec().title"
        >
          <defs>
            <marker
              [attr.id]="arrowEndId"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--accent-blue)" />
            </marker>
            <marker
              [attr.id]="arrowEndMutedId"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--border-strong)" />
            </marker>
          </defs>

          <!-- Aristas y etiquetas -->
          @for (edge of computedEdges(); track edge.key) {
            @let active = isEdgeHighlighted(edge);
            <g class="transition-opacity duration-200" [style.opacity]="hoveredNodeId() && !active ? 0.25 : 1">
              <line
                [attr.x1]="edge.x1"
                [attr.y1]="edge.y1"
                [attr.x2]="edge.x2"
                [attr.y2]="edge.y2"
                [attr.stroke]="active ? 'var(--accent-blue)' : 'var(--border-strong)'"
                [attr.stroke-width]="active ? 2 : 1.5"
                [attr.stroke-dasharray]="edge.dashed ? '5 4' : null"
                [attr.marker-end]="'url(#' + (active ? arrowEndId : arrowEndMutedId) + ')'"
                [attr.marker-start]="edge.bidirectional ? 'url(#' + (active ? arrowEndId : arrowEndMutedId) + ')' : null"
              />

              @if (edge.label) {
                @let pillW = edge.label.length * 6.4 + 18;
                <rect
                  [attr.x]="edge.labelX - pillW / 2"
                  [attr.y]="edge.labelY - 11"
                  [attr.width]="pillW"
                  height="22"
                  rx="6"
                  fill="var(--bg-card)"
                  [attr.stroke]="active ? 'var(--accent-blue)' : 'var(--border-subtle)'"
                  stroke-width="1"
                />
                <text
                  [attr.x]="edge.labelX"
                  [attr.y]="edge.labelY + 3.5"
                  text-anchor="middle"
                  fill="var(--text-secondary)"
                  font-size="10.5"
                  font-weight="500"
                  font-family="JetBrains Mono, monospace"
                >
                  {{ edge.label }}
                </text>
              }
            </g>
          }

          <!-- Nodos de componentes -->
          @for (node of spec().nodes; track node.id) {
            @let w = node.width ?? defaultWidth;
            @let h = node.height ?? defaultHeight;
            @let x0 = node.x - w / 2;
            @let y0 = node.y - h / 2;
            @let highlighted = isNodeHighlighted(node.id);
            @let accent = kindAccent(node.kind);

            <g
              tabindex="0"
              role="button"
              [attr.aria-label]="node.label + (node.sublabel ? ': ' + node.sublabel : '')"
              (mouseenter)="hoveredNodeId.set(node.id)"
              (mouseleave)="hoveredNodeId.set(null)"
              (focus)="hoveredNodeId.set(node.id)"
              (blur)="hoveredNodeId.set(null)"
              class="cursor-pointer outline-none transition-opacity duration-200"
              [style.opacity]="hoveredNodeId() && !highlighted ? 0.45 : 1"
            >
              <!-- Fondo tarjeta del nodo -->
              <rect
                [attr.x]="x0"
                [attr.y]="y0"
                [attr.width]="w"
                [attr.height]="h"
                rx="12"
                fill="var(--bg-card)"
                [attr.stroke]="hoveredNodeId() === node.id ? accent : 'var(--border-subtle)'"
                [attr.stroke-width]="hoveredNodeId() === node.id ? 2 : 1.2"
              />

              <!-- Barra superior de acento según tipo de nodo -->
              <rect
                [attr.x]="x0 + 12"
                [attr.y]="y0 + 1"
                [attr.width]="w - 24"
                height="3"
                rx="1.5"
                [attr.fill]="accent"
              />

              <!-- Etiqueta principal -->
              <text
                [attr.x]="node.x"
                [attr.y]="node.sublabel ? node.y - 3 : node.y + 4"
                text-anchor="middle"
                fill="var(--text-primary)"
                font-size="13"
                font-weight="600"
                font-family="Inter, sans-serif"
              >
                {{ node.label }}
              </text>

              <!-- Subetiqueta técnica -->
              @if (node.sublabel) {
                <text
                  [attr.x]="node.x"
                  [attr.y]="node.y + 15"
                  text-anchor="middle"
                  fill="var(--text-secondary)"
                  font-size="10.2"
                  font-family="JetBrains Mono, monospace"
                >
                  {{ node.sublabel }}
                </text>
              }
            </g>
          }
        </svg>
      </div>

      <!-- Leyenda y notas pendientes -->
      <div class="border-t border-line bg-surface-secondary px-5 py-3.5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-secondary">
            @for (entry of legendItems(); track entry.label) {
              <span class="inline-flex items-center gap-1.5">
                <span
                  class="h-2.5 w-2.5 rounded-full"
                  [style.background-color]="entry.accent"
                ></span>
                {{ entry.label }}
              </span>
            }
          </div>
          <span class="text-[11px] text-ink-secondary">
            Pasa el cursor o enfoca un nodo para resaltar sus conexiones.
          </span>
        </div>

        @if (spec().pendingNotes?.length) {
          <div class="mt-3 flex items-start gap-2 rounded-lg border border-line bg-surface-card px-3 py-2 text-xs text-ink-secondary">
            <app-icon name="info" sizeClass="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-violet" />
            <div>
              @for (note of spec().pendingNotes; track note) {
                <p>{{ note }}</p>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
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

      const geometry = this.computeEdgeGeometry(source, target, edge);
      list.push({
        key: `${edge.from}->${edge.to}`,
        from: edge.from,
        to: edge.to,
        ...geometry,
        label: edge.label ?? '',
        bidirectional: !!edge.bidirectional,
        dashed: !!edge.dashed,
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
    edge: ArchitectureEdge,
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
      labelX: (x1 + x2) / 2 + (edge.labelOffsetX ?? 0),
      labelY: (y1 + y2) / 2 + (edge.labelOffsetY ?? 0),
    };
  }
}
