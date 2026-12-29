import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION_ITEMS } from '../../core/data/portfolio.data';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';

@Component({
  selector: 'app-education',
  imports: [SectionTitleComponent, TechIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="educacion"
      class="section-spotlight border-b border-line bg-surface-secondary py-16 sm:py-24"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="05 / Formación"
          title="Educación"
        />

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          @for (edu of educationItems; track edu.id) {
            <article class="surface-card flex items-start gap-4 rounded-2xl p-6">
              <span
                class="flex h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-secondary"
              >
                @if (edu.logoSrc) {
                  <img
                    [src]="edu.logoSrc"
                    [alt]="edu.logoAlt ?? edu.institution"
                    class="h-full w-full object-cover"
                  />
                } @else {
                  <app-tech-icon [iconKey]="edu.iconKey" sizeClass="h-full w-full" />
                }
              </span>

              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="font-mono text-xs text-ink-secondary">
                    {{ edu.period }}
                  </span>
                  <span
                    class="rounded-md border border-line bg-surface-elevated px-2.5 py-0.5 text-xs font-medium text-ink-primary"
                  >
                    {{ edu.status }}
                  </span>
                </div>

                <h3 class="mt-2 text-lg font-bold text-ink-primary">
                  {{ edu.institution }}
                </h3>
                <p class="mt-1 text-sm font-medium text-ink-secondary sm:text-base">
                  {{ edu.program }}
                </p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  readonly educationItems = EDUCATION_ITEMS;
}
