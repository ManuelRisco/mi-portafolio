import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'sizeClass() + " inline-flex shrink-0 items-center justify-center"',
  },
  templateUrl: './tech-icon.component.html',
})
export class TechIconComponent {
  readonly iconKey = input.required<string>();
  readonly sizeClass = input<string>('h-4 w-4');
}
