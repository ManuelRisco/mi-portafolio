import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-toast-container',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      aria-live="polite"
      class="pointer-events-none fixed bottom-5 left-5 right-5 z-50 flex flex-col items-end gap-2 sm:left-auto sm:w-96"
    >
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          role="status"
          class="surface-card pointer-events-auto flex w-full items-start gap-3 rounded-xl p-3.5 shadow-lg"
        >
          <app-icon
            [name]="
              toast.variant === 'success'
                ? 'check'
                : toast.variant === 'warning'
                  ? 'alert-circle'
                  : 'info'
            "
            [sizeClass]="
              toast.variant === 'success'
                ? 'mt-0.5 h-4 w-4 shrink-0 text-emerald-500'
                : toast.variant === 'warning'
                  ? 'mt-0.5 h-4 w-4 shrink-0 text-amber-500'
                  : 'mt-0.5 h-4 w-4 shrink-0 text-brand-violet'
            "
          />
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-ink-primary">{{ toast.title }}</p>
            @if (toast.description) {
              <p class="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                {{ toast.description }}
              </p>
            }
          </div>
          <button
            type="button"
            (click)="toastService.dismiss(toast.id)"
            aria-label="Cerrar notificación"
            class="rounded-md p-1 text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink-primary cursor-pointer"
          >
            <app-icon name="x" sizeClass="h-3.5 w-3.5" />
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastContainerComponent {
  readonly toastService = inject(ToastService);
}
