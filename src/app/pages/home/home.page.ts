import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { SeoService } from '../../core/services/seo.service';
import { AboutComponent } from '../../sections/about/about.component';
import { ContactComponent } from '../../sections/contact/contact.component';
import { EducationComponent } from '../../sections/education/education.component';
import { ExperienceComponent } from '../../sections/experience/experience.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { ProjectsComponent } from '../../sections/projects/projects.component';
import { SkillsComponent } from '../../sections/skills/skills.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    EducationComponent,
    ContactComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class.section-highlighted]="navState.highlightedSection() === 'inicio'">
      <app-hero />
    </div>
    <div [class.section-highlighted]="navState.highlightedSection() === 'sobre-mi'">
      <app-about />
    </div>
    <div [class.section-highlighted]="navState.highlightedSection() === 'tecnologias'">
      <app-skills />
    </div>
    <div [class.section-highlighted]="navState.highlightedSection() === 'proyectos'">
      <app-projects />
    </div>
    <div [class.section-highlighted]="navState.highlightedSection() === 'experiencia'">
      <app-experience />
    </div>
    <div [class.section-highlighted]="navState.highlightedSection() === 'educacion'">
      <app-education />
    </div>
    <div [class.section-highlighted]="navState.highlightedSection() === 'contacto'">
      <app-contact />
    </div>
  `,
})
export class HomePage {
  private readonly seo = inject(SeoService);
  readonly navState = inject(NavigationStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.navState.setHomeActive(true);
    this.navState.setActiveSection('inicio');

    this.seo.updateMetadata({
      title: `${PERSONAL_PROFILE.shortName} — ${PERSONAL_PROFILE.roleTitle}`,
      description:
        'Portafolio profesional de Manuel Fabrizzio Risco Gil, Ingeniero de Sistemas especializado en aplicaciones web, integración ERP y automatización de procesos.',
      type: 'website',
    });

    if (isPlatformBrowser(this.platformId)) {
      this.route.fragment
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((fragment) => {
          if (fragment) {
            this.navState.setActiveSection(fragment);
            this.navState.triggerHighlight(fragment);
          }
        });

      afterNextRender(() => {
        this.setupSectionObserver();
      });
    }
  }

  private setupSectionObserver(): void {
    const win = this.document.defaultView;
    if (!win || typeof win.IntersectionObserver !== 'function') {
      return;
    }

    const observer = new win.IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          this.navState.setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const item of NAV_ITEMS) {
      const element = this.document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    }

    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
