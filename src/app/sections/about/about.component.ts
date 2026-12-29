import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-about',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="sobre-mi"
      class="section-spotlight border-b border-line bg-surface-secondary py-16 sm:py-24"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="01 / Sobre mí"
          title="Ingeniería de Sistemas"
        />

        <div class="mt-6 max-w-3xl space-y-4">
          @for (paragraph of profile.aboutParagraphs; track paragraph) {
            <p class="text-base leading-relaxed text-ink-secondary sm:text-lg">
              {{ paragraph }}
            </p>
          }
        </div>

        <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          @for (highlight of profile.aboutHighlights; track highlight.label) {
            <div class="surface-card flex flex-col justify-between rounded-2xl p-6">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs uppercase tracking-wider text-ink-secondary">
                  {{ highlight.label }}
                </span>
                <span class="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface-secondary text-brand-violet">
                  <app-icon [name]="highlight.icon" sizeClass="h-6 w-6" />
                </span>
              </div>

              <div class="mt-5">
                <p class="text-lg font-semibold text-ink-primary">
                  {{ highlight.value }}
                </p>
                <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {{ highlight.detail }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly profile = PERSONAL_PROFILE;
}
