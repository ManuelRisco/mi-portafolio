import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../core/models/project.model';
import { IconComponent } from '../icon/icon.component';
import { TechnologyBadgeComponent } from '../technology-badge/technology-badge.component';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, IconComponent, TechnologyBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="surface-card-interactive group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <!-- Encabezado visual: imagen real o preview esquemática del proyecto -->
      <a
        [routerLink]="['/proyectos', project().slug]"
        class="relative block aspect-[16/9] w-full overflow-hidden border-b border-line bg-surface-secondary focus-visible:outline-none"
        [attr.aria-label]="'Abrir documentación técnica de ' + project().title"
      >
        @if (!project().coverIsPlaceholder) {
          <img
            [src]="project().coverImage"
            [alt]="project().coverAlt"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        } @else {
          <div class="relative flex h-full w-full flex-col justify-between bg-tech-grid p-5">
            <div class="flex items-center justify-between gap-2">
              <span
                class="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-card/90 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-brand-violet"></span>
                0{{ project().order }} · /proyectos/{{ project().slug }}
              </span>
              <span
                class="rounded-md border border-line bg-surface-card/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary"
              >
                Arquitectura + Docs
              </span>
            </div>

            <!-- Esquema visual minimalista basado en los nodos reales de la arquitectura -->
            <div class="my-auto flex items-center justify-center gap-2 py-3 sm:gap-3">
              @for (node of previewNodes(); track node.id; let isLast = $last) {
                <div
                  class="flex min-w-0 flex-1 flex-col items-center rounded-xl border border-line bg-surface-card/95 px-2.5 py-2 text-center shadow-xs transition-colors group-hover:border-line-strong"
                >
                  <span
                    class="truncate text-[11px] font-semibold text-ink-primary sm:text-xs"
                  >
                    {{ node.label }}
                  </span>
                  @if (node.sublabel) {
                    <span class="mt-0.5 hidden truncate font-mono text-[10px] text-ink-secondary sm:block">
                      {{ node.sublabel }}
                    </span>
                  }
                </div>
                @if (!isLast) {
                  <app-icon
                    name="arrow-right"
                    sizeClass="h-3.5 w-3.5 shrink-0 text-brand-blue/70"
                  />
                }
              }
            </div>

            <div class="flex items-center justify-between text-[11px] text-ink-secondary">
              <span>{{ project().modules.length }} módulos documentados</span>
              <span class="font-mono text-brand-blue">Vista previa técnica</span>
            </div>
          </div>
        }
      </a>

      <!-- Cuerpo de tarjeta -->
      <div class="flex flex-1 flex-col p-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span
            class="inline-flex items-center rounded-full border border-line bg-surface-elevated/70 px-2.5 py-0.5 text-xs font-medium text-brand-violet"
          >
            {{ project().category }}
          </span>
        </div>

        <h3 class="mt-3 text-lg font-semibold leading-snug text-ink-primary sm:text-xl">
          <a
            [routerLink]="['/proyectos', project().slug]"
            class="transition-colors hover:text-brand-violet"
          >
            {{ project().title }}
          </a>
        </h3>

        <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
          {{ project().summary }}
        </p>

        <!-- Tecnologías principales -->
        <div class="mt-5 flex flex-wrap gap-2">
          @for (tech of project().primaryTechnologies; track tech.name) {
            <app-technology-badge
              [name]="tech.name"
              [iconKey]="tech.iconKey"
              size="sm"
            />
          }
        </div>

        <!-- Acción principal -->
        <div class="mt-6 flex items-center justify-between border-t border-line pt-4">
          <a
            [routerLink]="['/proyectos', project().slug]"
            class="inline-flex items-center gap-2 text-sm font-semibold text-ink-primary transition-colors hover:text-brand-violet"
          >
            <span>Ver proyecto</span>
            <app-icon
              name="arrow-right"
              sizeClass="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>

          <span class="font-mono text-xs text-ink-secondary">
            {{ project().flowDiagrams.length }} flujos · {{ project().gallery.length }} vistas
          </span>
        </div>
      </div>
    </article>
  `,
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();

  readonly previewNodes = computed(() =>
    this.project().architectureDiagram.nodes.slice(0, 3),
  );
}
