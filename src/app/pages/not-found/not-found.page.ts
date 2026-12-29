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
  templateUrl: './not-found.page.html',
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
