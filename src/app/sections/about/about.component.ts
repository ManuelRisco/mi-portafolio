import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-about',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="sobre-mi" class="border-b border-line bg-surface-secondary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="01 / Sobre mí"
          title="Ingeniería de software orientada a resultados reales"
          subtitle="Combinación de formación universitaria sólida, experiencia en sistemas empresariales y atención a la arquitectura y calidad del código."
        />

        <div class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <!-- Descripción profesional -->
          <div class="space-y-4 lg:col-span-6">
            @for (paragraph of profile.aboutParagraphs; track paragraph) {
              <p class="text-base leading-relaxed text-ink-secondary">
                {{ paragraph }}
              </p>
            }

            <div class="mt-6 flex flex-wrap gap-3 pt-2">
              <div class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-card px-3.5 py-2 text-xs font-medium text-ink-primary">
                <app-icon name="map-pin" sizeClass="h-3.5 w-3.5 text-brand-violet" />
                <span>{{ profile.location }}</span>
              </div>
              <div class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-card px-3.5 py-2 text-xs font-medium text-ink-primary">
                <app-icon name="shield" sizeClass="h-3.5 w-3.5 text-brand-blue" />
                <span>Enfoque en seguridad y escalabilidad</span>
              </div>
            </div>
          </div>

          <!-- Datos destacados verificables -->
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            @for (highlight of profile.aboutHighlights; track highlight.label) {
              <div class="surface-card flex flex-col justify-between rounded-2xl p-5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    {{ highlight.label }}
                  </span>
                  <span class="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-secondary text-brand-violet">
                    <app-icon [name]="highlight.icon" sizeClass="h-4 w-4" />
                  </span>
                </div>

                <div class="mt-4">
                  <p class="text-base font-semibold text-ink-primary">
                    {{ highlight.value }}
                  </p>
                  <p class="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {{ highlight.detail }}
                  </p>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly profile = PERSONAL_PROFILE;
}
