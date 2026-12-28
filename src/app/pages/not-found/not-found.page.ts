import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { SeoService } from '../../core/services/seo.service';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
      <p class="font-mono text-sm font-semibold text-brand-violet">404</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
        Página no encontrada
      </h1>
      <p class="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
        La ruta solicitada no forma parte del portafolio. Puedes regresar al inicio o ir directamente a los proyectos documentados.
      </p>

      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a
          [routerLink]="['/']"
          class="inline-flex items-center gap-2 rounded-xl bg-brand-violet px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <app-icon name="arrow-left" sizeClass="h-4 w-4" />
          <span>Ir al inicio</span>
        </a>
        <a
          [routerLink]="['/']"
          fragment="proyectos"
          class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-card px-5 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-line-strong"
        >
          <span>Ver proyectos</span>
        </a>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  private readonly seo = inject(SeoService);
  private readonly navState = inject(NavigationStateService);

  constructor() {
    this.navState.setHomeActive(false);
    this.seo.updateMetadata({
      title: `Página no encontrada — ${PERSONAL_PROFILE.shortName}`,
      description: 'La ruta solicitada no está disponible.',
    });
  }
}
