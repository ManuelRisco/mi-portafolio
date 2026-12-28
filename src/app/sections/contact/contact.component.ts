import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CONTACT_CONFIG } from '../../core/data/portfolio.data';
import { ContactChannel } from '../../core/models/portfolio.model';
import { ExternalLinkService } from '../../core/services/external-link.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-contact',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contacto" class="section-spotlight bg-surface-primary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="06 / Contacto"
          title="Conversemos"
          [subtitle]="contactConfig.headline"
        />

        <div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          @for (channel of contactConfig.channels; track channel.id) {
            <div class="surface-card-interactive flex flex-col justify-between rounded-2xl p-5">
              <div class="flex items-center justify-between gap-2">
                <span
                  class="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-secondary text-brand-violet"
                >
                  <app-icon [name]="channel.icon" sizeClass="h-5 w-5" />
                </span>

                @if (channel.id === 'email') {
                  <button
                    type="button"
                    (click)="copyEmail(channel)"
                    class="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-secondary px-2.5 py-1 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:text-brand-violet cursor-pointer"
                  >
                    <app-icon [name]="copied() ? 'check' : 'copy'" sizeClass="h-3.5 w-3.5" />
                    <span>{{ copied() ? 'Copiado' : 'Copiar' }}</span>
                  </button>
                } @else {
                  <a
                    [href]="channel.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    [attr.aria-label]="'Abrir ' + channel.label"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-secondary text-ink-secondary transition-colors hover:border-brand-blue hover:text-brand-blue"
                  >
                    <app-icon name="external-link" sizeClass="h-3.5 w-3.5" />
                  </a>
                }
              </div>

              <a
                [href]="channel.href"
                [target]="channel.id === 'email' ? null : '_blank'"
                [rel]="channel.id === 'email' ? null : 'noopener noreferrer'"
                class="mt-5 block group"
              >
                <p class="text-base font-semibold text-ink-primary transition-colors group-hover:text-brand-violet">
                  {{ channel.label }}
                </p>
                <p class="mt-1 truncate font-mono text-xs text-ink-secondary sm:text-sm">
                  {{ channel.displayValue }}
                </p>
              </a>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly contactConfig = CONTACT_CONFIG;
  private readonly externalLinks = inject(ExternalLinkService);
  readonly copied = signal(false);

  async copyEmail(channel: ContactChannel): Promise<void> {
    const ok = await this.externalLinks.copyText(
      channel.displayValue,
      'Correo electrónico',
    );
    if (ok) {
      this.copied.set(true);
      if (typeof window !== 'undefined') {
        window.setTimeout(() => this.copied.set(false), 2400);
      }
    }
  }
}
