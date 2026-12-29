import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION_ITEMS } from '../../core/data/portfolio.data';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-education',
  imports: [SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './education.component.html',
})
export class EducationComponent {
  readonly educationItems = EDUCATION_ITEMS;
}
