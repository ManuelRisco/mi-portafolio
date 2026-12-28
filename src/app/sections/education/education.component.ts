import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION_ITEMS } from '../../core/data/portfolio.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-education',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="educacion" class="border-b border-line bg-surface-secondary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="05 / Formación"
          title="Educación"
          subtitle="Formación universitaria en Ingeniería de Sistemas Computacionales y especialización práctica en desarrollo web."
        />

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          @for (edu of educationItems; track edu.id) {
            <article class="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <div class="flex items-start justify-between gap-3">
                  <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary text-brand-violet"
                  >
                    <app-icon name="graduation-cap" sizeClass="h-5 w-5" />
                  </span>
                  <span
                    class="rounded-md border border-line bg-surface-secondary px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {{ edu.period }}
                  </span>
                </div>

                <h3 class="mt-5 text-lg font-semibold text-ink-primary">
                  {{ edu.institution }}
                </h3>
                <p class="mt-1 text-sm font-medium text-brand-blue">
                  {{ edu.program }}
                </p>
                <p class="mt-2 text-sm font-medium text-ink-primary">
                  {{ edu.status }}
                </p>

                @if (edu.recognition) {
                  <div
                    class="mt-4 inline-flex items-center gap-2 rounded-lg border border-brand-violet/30 bg-brand-violet/10 px-3 py-1.5 text-xs font-semibold text-brand-violet"
                  >
                    <app-icon name="sparkles" sizeClass="h-3.5 w-3.5 shrink-0" />
                    <span>Reconocimiento: {{ edu.recognition }}</span>
                  </div>
                }
              </div>

              <ul class="mt-5 space-y-2 border-t border-line pt-4">
                @for (detail of edu.details; track detail) {
                  <li class="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong"></span>
                    <span>{{ detail }}</span>
                  </li>
                }
              </ul>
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
