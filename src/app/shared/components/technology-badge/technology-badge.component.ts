import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TechIconComponent } from '../tech-icon/tech-icon.component';

@Component({
  selector: 'app-technology-badge',
  imports: [TechIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-secondary font-medium text-ink-primary transition-colors hover:border-line-strong"
      [class]="size() === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'"
    >
      <app-tech-icon
        [iconKey]="iconKey()"
        [sizeClass]="size() === 'sm' ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'"
      />
      <span>{{ name() }}</span>
    </span>
  `,
})
export class TechnologyBadgeComponent {
  readonly name = input.required<string>();
  readonly iconKey = input.required<string>();
  readonly size = input<'sm' | 'md'>('md');
}
