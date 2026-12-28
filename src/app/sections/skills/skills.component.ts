import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_CATEGORIES } from '../../core/data/skills.data';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { TechnologyBadgeComponent } from '../../shared/components/technology-badge/technology-badge.component';

@Component({
  selector: 'app-skills',
  imports: [SectionTitleComponent, TechnologyBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="tecnologias" class="border-b border-line bg-surface-primary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="02 / Stack tecnológico"
          title="Tecnologías y herramientas"
          subtitle="Herramientas aplicadas en proyectos empresariales, automatización, gestión documental, pruebas de software y estudio académico."
        />

        <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          @for (category of categories; track category.id; let isLast = $last) {
            <article
              class="surface-card rounded-2xl p-6"
              [class.md:col-span-2]="isLast && categories.length % 2 !== 0"
            >
              <div class="flex flex-col gap-1">
                <h3 class="text-base font-semibold text-ink-primary">
                  {{ category.title }}
                </h3>
                <p class="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {{ category.subtitle }}
                </p>
              </div>

              <div class="mt-4 flex flex-wrap gap-2.5">
                @for (item of category.items; track item.name) {
                  <app-technology-badge
                    [name]="item.name"
                    [iconKey]="item.iconKey"
                    size="md"
                  />
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly categories = SKILL_CATEGORIES;
}
