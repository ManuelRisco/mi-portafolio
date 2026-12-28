import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="align() === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'">
      <p
        class="font-mono text-xs font-semibold tracking-widest uppercase text-brand-violet sm:text-sm"
      >
        {{ eyebrow() }}
      </p>
      <h2
        class="mt-2.5 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl"
      >
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p class="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {{ subtitle() }}
        </p>
      }
    </div>
  `,
})
export class SectionTitleComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly align = input<'left' | 'center'>('left');
}
