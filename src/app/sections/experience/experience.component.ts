import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE_ITEMS } from '../../core/data/experience.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-experience',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experiencia" class="border-b border-line bg-surface-primary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="04 / Trayectoria"
          title="Experiencia profesional"
          subtitle="Participación en el desarrollo de aplicaciones internas, integración con sistemas ERP, automatización y gestión de bases de datos."
        />

        <!-- Línea de tiempo vertical -->
        <div class="relative mt-12 pl-6 sm:pl-8">
          <div
            class="absolute bottom-2 left-2.5 top-2 w-px bg-line sm:left-3"
            aria-hidden="true"
          ></div>

          <div class="space-y-8">
            @for (item of experiences; track item.id) {
              <article class="relative">
                <!-- Marcador en la línea temporal -->
                <span
                  class="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-surface-primary sm:-left-[26px]"
                  [class]="item.isCurrent ? 'border-brand-violet' : 'border-line-strong'"
                  aria-hidden="true"
                >
                  @if (item.isCurrent) {
                    <span class="h-1.5 w-1.5 rounded-full bg-brand-violet"></span>
                  }
                </span>

                <div class="surface-card rounded-2xl p-6 sm:p-7">
                  <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div class="flex flex-wrap items-center gap-2.5">
                        <h3 class="text-lg font-semibold text-ink-primary">
                          {{ item.company }}
                        </h3>
                        @if (item.isCurrent) {
                          <span
                            class="inline-flex items-center gap-1.5 rounded-full border border-brand-violet/30 bg-brand-violet/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-violet"
                          >
                            <span class="h-1.5 w-1.5 rounded-full bg-brand-violet"></span>
                            Actualidad
                          </span>
                        }
                      </div>
                      <p class="mt-1 text-sm font-medium text-brand-blue">
                        {{ item.role }}
                      </p>
                    </div>

                    <div class="flex flex-col items-start gap-1 sm:items-end">
                      <span
                        class="rounded-md border border-line bg-surface-secondary px-2.5 py-1 font-mono text-xs text-ink-primary"
                      >
                        {{ item.period }}
                      </span>
                      <span class="inline-flex items-center gap-1 text-xs text-ink-secondary">
                        <app-icon name="map-pin" sizeClass="h-3 w-3" />
                        {{ item.location }}
                      </span>
                    </div>
                  </div>

                  <ul class="mt-5 space-y-2.5">
                    @for (responsibility of item.responsibilities; track responsibility) {
                      <li class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                        <span
                          class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue/80"
                          aria-hidden="true"
                        ></span>
                        <span>{{ responsibility }}</span>
                      </li>
                    }
                  </ul>

                  <div class="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                    @for (tech of item.technologies; track tech) {
                      <span
                        class="rounded-md border border-line bg-surface-secondary px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {{ tech }}
                      </span>
                    }
                  </div>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCE_ITEMS;
}
