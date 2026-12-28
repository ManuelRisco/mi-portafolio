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
      <a
        [routerLink]="['/proyectos', project().slug]"
        class="relative block aspect-[16/9] w-full overflow-hidden border-b border-line bg-surface-secondary focus-visible:outline-none"
        [attr.aria-label]="'Abrir proyecto ' + project().shortTitle"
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
          <div
            role="img"
            [attr.aria-label]="project().coverAlt"
            class="relative flex h-full w-full flex-col justify-between bg-tech-grid p-5"
          >
            <span
              class="w-fit rounded-md border border-line bg-surface-card/95 px-2.5 py-1 font-mono text-xs font-medium text-brand-violet"
            >
              {{ project().architectureType }}
            </span>

            <div class="my-auto flex items-center justify-center gap-2 py-2 sm:gap-3">
              @for (node of previewNodes(); track node.id; let isLast = $last) {
                <div
                  class="flex min-w-0 flex-1 flex-col items-center rounded-xl border border-line bg-surface-card/95 px-2.5 py-2 text-center shadow-xs transition-colors group-hover:border-line-strong"
                >
                  <span class="truncate text-xs font-semibold text-ink-primary">
                    {{ node.label }}
                  </span>
                </div>
                @if (!isLast) {
                  <app-icon
                    name="arrow-right"
                    sizeClass="h-3.5 w-3.5 shrink-0 text-brand-blue/80"
                  />
                }
              }
            </div>
          </div>
        }
      </a>

      <div class="flex flex-1 flex-col justify-between p-6">
        <div>
          <span
            class="inline-flex items-center rounded-full border border-line bg-surface-elevated/70 px-3 py-1 text-xs font-semibold text-brand-violet"
          >
            {{ project().architectureType }}
          </span>

          <h3 class="mt-3.5 text-xl font-bold leading-snug text-ink-primary">
            <a
              [routerLink]="['/proyectos', project().slug]"
              class="transition-colors hover:text-brand-violet"
            >
              {{ project().title }}
            </a>
          </h3>

          <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {{ project().summary }}
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            @for (tech of project().allTechnologies; track tech.name) {
              <app-technology-badge
                [name]="tech.name"
                [iconKey]="tech.iconKey"
                size="sm"
              />
            }
          </div>
        </div>

        <div class="mt-6 border-t border-line pt-4">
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
