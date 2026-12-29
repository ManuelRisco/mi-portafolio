import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_CATEGORIES } from '../../core/data/skills.data';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { TechnologyBadgeComponent } from '../../shared/components/technology-badge/technology-badge.component';

@Component({
  selector: 'app-skills',
  imports: [SectionTitleComponent, TechnologyBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  readonly categories = SKILL_CATEGORIES;
}
