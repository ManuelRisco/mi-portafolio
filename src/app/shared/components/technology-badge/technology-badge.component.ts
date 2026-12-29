import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TechIconComponent } from '../tech-icon/tech-icon.component';

@Component({
  selector: 'app-technology-badge',
  imports: [TechIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './technology-badge.component.html',
})
export class TechnologyBadgeComponent {
  readonly name = input.required<string>();
  readonly iconKey = input.required<string>();
  readonly size = input<'sm' | 'md'>('md');
}
