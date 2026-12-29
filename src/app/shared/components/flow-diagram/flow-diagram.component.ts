import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FlowDiagramSpec } from '../../../core/models/project.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-flow-diagram',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="surface-card overflow-hidden rounded-2xl">
      <div class="border-b border-line bg-surface-secondary px-5 py-4">
        <h4 class="text-base font-semibold text-ink-primary">{{ flow().title }}</h4>
        <p class="mt-0.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
          {{ flow().subtitle }}
        </p>
      </div>

      <div class="p-5 sm:p-6">
        <ol
          class="grid grid-cols-1 gap-4 md:grid-cols-2"
          [class.lg:grid-cols-3]="flow().steps.length === 3"
          [class.lg:grid-cols-4]="flow().steps.length >= 4"
        >
          @for (item of flow().steps; track item.step; let isLast = $last) {
            <li
              class="relative flex flex-col justify-between rounded-xl border border-line bg-surface-secondary p-4"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-violet/12 font-mono text-xs font-semibold text-brand-violet"
                  >
                    {{ item.step }}
                  </span>
                  @if (item.badge) {
                    <span
                      class="rounded-md border border-line bg-surface-card px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                    >
                      {{ item.badge }}
                    </span>
                  }
                </div>

                <h5 class="mt-3 text-sm font-semibold text-ink-primary">
                  {{ item.title }}
                </h5>
                <p class="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {{ item.description }}
                </p>
              </div>

              <div class="mt-4 flex items-center justify-between border-t border-line pt-2.5">
                <span class="font-mono text-[11px] text-ink-secondary">
                  {{ item.actor }}
                </span>
                @if (!isLast) {
                  <app-icon
                    name="arrow-right"
                    sizeClass="hidden h-3.5 w-3.5 text-ink-secondary/60 lg:block"
                  />
                }
              </div>
            </li>
          }
        </ol>
      </div>
    </div>
  `,
})
export class FlowDiagramComponent {
  readonly flow = input.required<FlowDiagramSpec>();
}
