import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly profile = PERSONAL_PROFILE;
  readonly currentYear = new Date().getFullYear();
}
