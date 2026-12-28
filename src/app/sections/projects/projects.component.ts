import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../../core/data/projects.data';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-projects',
  imports: [SectionTitleComponent, ProjectCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="proyectos" class="border-b border-line bg-surface-secondary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="03 / Proyectos destacados"
          title="Vitrina técnica de sistemas desarrollados"
          subtitle="Cada proyecto cuenta con su propia página de documentación técnica, arquitectura, flujos operativos, decisiones de diseño y galería."
        />

        <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          @for (project of projects; track project.id) {
            <app-project-card [project]="project" />
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
}
