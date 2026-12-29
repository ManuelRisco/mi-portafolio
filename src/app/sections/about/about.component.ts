import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-about',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
})
export class AboutComponent {
  readonly profile = PERSONAL_PROFILE;
}
