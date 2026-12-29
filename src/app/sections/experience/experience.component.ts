import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE_ITEMS } from '../../core/data/experience.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-experience',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCE_ITEMS;
}
