import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="section-spotlight relative overflow-hidden border-b border-line bg-surface-primary py-20 sm:py-28 lg:py-32"
    >
      <div
        class="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl opacity-20"
        style="background: radial-gradient(circle, var(--accent-violet), transparent 70%)"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl">
          <p class="text-lg font-medium text-ink-secondary sm:text-xl">
            {{ profile.heroGreeting }}
          </p>

          <h1 class="mt-3 text-4xl font-extrabold tracking-tight text-ink-primary sm:text-6xl">
            {{ profile.roleTitle }}
          </h1>

          <p class="mt-6 max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
            {{ profile.heroDescription }}
          </p>

          <div class="mt-9 flex flex-wrap items-center gap-4">
            <a
              [routerLink]="['/']"
              fragment="proyectos"
              (click)="goToSection($event, 'proyectos')"
              class="inline-flex items-center gap-2 rounded-xl bg-brand-violet px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <span>Explorar proyectos</span>
              <app-icon name="arrow-right" sizeClass="h-4 w-4" />
            </a>

            <a
              [routerLink]="['/']"
              fragment="contacto"
              (click)="goToSection($event, 'contacto')"
              class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-card px-6 py-3.5 text-base font-semibold text-ink-primary transition-colors hover:border-line-strong hover:bg-surface-elevated"
            >
              <span>Contáctame</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly profile = PERSONAL_PROFILE;
  private readonly navState = inject(NavigationStateService);

  goToSection(event: Event, fragment: string): void {
    event.preventDefault();
    this.navState.navigateToSection(fragment);
  }
}
