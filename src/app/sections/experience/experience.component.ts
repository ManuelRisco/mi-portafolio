import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE_ITEMS } from '../../core/data/experience.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-experience',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="experiencia"
      class="section-spotlight border-b border-line bg-surface-primary py-16 sm:py-24"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="04 / Trayectoria"
          title="Experiencia profesional"
        />

        <!-- Cronología vertical refinada -->
        <div class="relative mt-12 space-y-8">
          <div
            class="absolute bottom-4 left-3 top-4 w-px bg-line md:left-[220px]"
            aria-hidden="true"
          ></div>

          @for (item of experiences; track item.id) {
            <article class="relative grid grid-cols-1 gap-4 pl-10 md:grid-cols-12 md:gap-8 md:pl-0">
              <!-- Columna izquierda de fecha y ubicación en escritorio -->
              <div class="md:col-span-3 md:pr-8 md:text-right">
                <span
                  class="inline-flex items-center rounded-lg border border-line bg-surface-card px-3 py-1 font-mono text-xs font-medium text-ink-primary"
                >
                  {{ item.period }}
                </span>
                <p class="mt-2 flex items-center gap-1.5 text-sm text-ink-secondary md:justify-end">
                  <app-icon name="map-pin" sizeClass="h-3.5 w-3.5 shrink-0" />
                  <span>{{ item.location }}</span>
                </p>
              </div>

              <!-- Nodo sobre el eje cronológico -->
              <span
                class="absolute left-[5px] top-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-surface-primary md:left-[212px]"
                [class]="item.isCurrent ? 'border-brand-violet' : 'border-line-strong'"
                aria-hidden="true"
              >
                @if (item.isCurrent) {
                  <span class="h-1.5 w-1.5 rounded-full bg-brand-violet"></span>
                }
              </span>

              <!-- Tarjeta de contenido -->
              <div class="surface-card rounded-2xl p-6 md:col-span-9">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 class="text-lg font-bold text-ink-primary sm:text-xl">
                      {{ item.company }}
                    </h3>
                    <p class="mt-0.5 text-sm font-semibold text-ink-primary/85 sm:text-base">
                      {{ item.role }}
                    </p>
                  </div>

                  @if (item.isCurrent) {
                    <span
                      class="inline-flex items-center gap-1.5 rounded-full border border-brand-violet/30 bg-brand-violet/10 px-3 py-1 font-mono text-xs font-medium text-brand-violet"
                    >
                      <span class="h-1.5 w-1.5 rounded-full bg-brand-violet"></span>
                      Actualidad
                    </span>
                  }
                </div>

                <ul class="mt-4 space-y-2">
                  @for (responsibility of item.responsibilities; track responsibility) {
                    <li class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      <span
                        class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong"
                        aria-hidden="true"
                      ></span>
                      <span>{{ responsibility }}</span>
                    </li>
                  }
                </ul>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCE_ITEMS;
}
