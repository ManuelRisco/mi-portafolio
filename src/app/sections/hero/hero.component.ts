import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly profile = PERSONAL_PROFILE;
  private readonly navState = inject(NavigationStateService);

  goToSection(event: Event, fragment: string): void {
    event.preventDefault();
    this.navState.navigateToSection(fragment);
  }
}
