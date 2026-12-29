import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { CONTACT_CONFIG } from '../../core/data/portfolio.data';
import { ContactChannel } from '../../core/models/portfolio.model';
import { ExternalLinkService } from '../../core/services/external-link.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';

@Component({
  selector: 'app-contact',
  imports: [SectionTitleComponent, IconComponent, TechIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contacto" class="section-spotlight bg-surface-primary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="06 / Contacto"
          title="Conversemos"
          [subtitle]="contactConfig.headline"
        />

        <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          @for (channel of contactConfig.channels; track channel.id) {
            <article class="surface-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div
                  class="h-12 w-12 overflow-hidden rounded-xl border border-line"
                >
                  <app-tech-icon
                    [iconKey]="channel.id === 'email' ? 'gmail' : channel.id"
                    sizeClass="h-full w-full"
                  />
                </div>

                <h3 class="mt-5 text-lg font-semibold text-ink-primary">
                  {{ channel.label }}
                </h3>
                <p
                  class="mt-1 truncate font-mono text-sm text-ink-secondary"
                  [title]="channel.displayValue"
                >
                  {{ channel.displayValue }}
                </p>
              </div>

              <div class="mt-6">
                @if (channel.id === 'email') {
                  <button
                    type="button"
                    (click)="copyEmail(channel)"
                    [disabled]="copied()"
                    class="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default"
                    [class]="
                      copied()
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'border-line bg-surface-secondary text-ink-primary hover:border-brand-violet hover:bg-brand-violet hover:text-white'
                    "
                  >
                    <app-icon [name]="copied() ? 'check' : 'copy'" sizeClass="h-4 w-4 shrink-0" />
                    <span>{{ copied() ? 'Copiado' : 'Copiar correo' }}</span>
                  </button>
                } @else {
                  <a
                    [href]="channel.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface-secondary px-4 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:bg-brand-violet hover:text-white"
                  >
                    <span>Abrir {{ channel.label }}</span>
                    <app-icon name="external-link" sizeClass="h-4 w-4 shrink-0" />
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly contactConfig = CONTACT_CONFIG;
  private readonly externalLinks = inject(ExternalLinkService);
  private readonly destroyRef = inject(DestroyRef);

  private copyResetTimer: number | null = null;
  readonly copied = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyResetTimer !== null) {
        window.clearTimeout(this.copyResetTimer);
      }
    });
  }

  async copyEmail(channel: ContactChannel): Promise<void> {
    if (this.copied()) {
      return;
    }

    const ok = await this.externalLinks.copyText(channel.displayValue);
    if (ok) {
      this.copied.set(true);
      if (typeof window !== 'undefined') {
        if (this.copyResetTimer !== null) {
          window.clearTimeout(this.copyResetTimer);
        }
        this.copyResetTimer = window.setTimeout(() => {
          this.copied.set(false);
          this.copyResetTimer = null;
        }, 2500);
      }
    }
  }
}
