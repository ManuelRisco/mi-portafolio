import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { AlertModalService } from '../../../core/services/alert-modal.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-alert-modal',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (modalService.state(); as modal) {
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="alert-modal-title"
        aria-describedby="alert-modal-desc"
        (click)="modalService.close()"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      >
        <div
          (click)="$event.stopPropagation()"
          class="surface-card w-full max-w-md overflow-hidden rounded-2xl shadow-2xl"
        >
          <div class="p-6 sm:p-7">
            <div class="flex items-start justify-between gap-4">
              <div class="flex items-start gap-3.5">
                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary"
                  [class]="
                    modal.variant === 'success'
                      ? 'text-emerald-500'
                      : modal.variant === 'warning'
                        ? 'text-amber-500'
                        : 'text-brand-violet'
                  "
                >
                  <app-icon
                    [name]="
                      modal.variant === 'success'
                        ? 'check'
                        : modal.variant === 'warning'
                          ? 'alert-circle'
                          : 'info'
                    "
                    sizeClass="h-5 w-5"
                  />
                </span>

                <div>
                  <h3 id="alert-modal-title" class="text-lg font-semibold text-ink-primary">
                    {{ modal.title }}
                  </h3>
                  @if (modal.description) {
                    <p
                      id="alert-modal-desc"
                      class="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base"
                    >
                      {{ modal.description }}
                    </p>
                  }
                </div>
              </div>

              <button
                type="button"
                (click)="modalService.close()"
                aria-label="Cerrar alerta"
                class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-secondary text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary cursor-pointer"
              >
                <app-icon name="x" sizeClass="h-4 w-4" />
              </button>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
              @if (modal.actionLabel && modal.actionHref) {
                <a
                  [href]="modal.actionHref"
                  target="_blank"
                  rel="noopener noreferrer"
                  (click)="modalService.close()"
                  class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-secondary px-4 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:text-brand-violet"
                >
                  <app-icon name="external-link" sizeClass="h-4 w-4" />
                  <span>{{ modal.actionLabel }}</span>
                </a>
              }

              <button
                type="button"
                (click)="modalService.close()"
                class="inline-flex items-center justify-center rounded-xl bg-brand-violet px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
              >
                {{ modal.confirmLabel ?? 'Entendido' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class AlertModalComponent {
  readonly modalService = inject(AlertModalService);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.modalService.state()) {
      this.modalService.close();
    }
  }
}
