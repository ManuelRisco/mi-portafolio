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
      class="section-spotlight relative overflow-hidden border-b border-line bg-surface-primary py-16 sm:py-24 lg:py-28"
    >
      <div
        class="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl opacity-20"
        style="background: radial-gradient(circle, var(--accent-violet), transparent 70%)"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <!-- Retrato circular adaptado a modo claro y modo oscuro -->
        <div class="relative mb-7">
          <div
            class="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-brand-violet/25 via-brand-blue/20 to-transparent blur-xl"
            aria-hidden="true"
          ></div>

          <div
            class="relative rounded-full bg-gradient-to-br from-brand-violet/75 via-brand-blue/55 to-line-strong p-[3px] shadow-lg"
          >
            <div class="rounded-full bg-surface-primary p-1">
              <div
                class="relative h-32 w-32 overflow-hidden rounded-full bg-slate-100 dark:bg-surface-elevated sm:h-36 sm:w-36 md:h-40 md:w-40"
              >
                <img
                  [src]="profile.profileImage"
                  [alt]="profile.profileImageAlt"
                  width="160"
                  height="160"
                  fetchpriority="high"
                  class="h-full w-full object-cover object-top transition-transform duration-300 dark:brightness-[0.94] dark:contrast-[1.04]"
                />
                <div
                  class="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-slate-900/10 dark:ring-white/15 dark:bg-[radial-gradient(circle_at_center,transparent_58%,rgba(11,13,18,0.32)_100%)]"
                  aria-hidden="true"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <p class="text-lg font-medium text-ink-secondary sm:text-xl">
          {{ profile.heroGreeting }}
        </p>

        <h1 class="mt-3 text-4xl font-extrabold tracking-tight text-ink-primary sm:text-6xl">
          {{ profile.roleTitle }}
        </h1>

        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
          {{ profile.heroDescription }}
        </p>

        <div class="mt-9 flex flex-wrap items-center justify-center gap-4">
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
