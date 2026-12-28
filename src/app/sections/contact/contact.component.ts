import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CONTACT_CONFIG, PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { ContactChannel } from '../../core/models/portfolio.model';
import { CvDownloadService } from '../../core/services/cv-download.service';
import { ExternalLinkService } from '../../core/services/external-link.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-contact',
  imports: [SectionTitleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contacto" class="bg-surface-primary py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-title
          eyebrow="06 / Contacto"
          title="Conversemos"
          [subtitle]="contactConfig.subtitle"
        />

        <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Tarjeta principal de mensaje y copia rápida de correo -->
          <div class="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 class="text-xl font-semibold leading-snug text-ink-primary sm:text-2xl">
                {{ contactConfig.headline }}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
                Ubicado en {{ profile.location }}. Puedes copiar el correo directamente o abrir cualquiera de los canales configurados.
              </p>

              @if (emailChannel; as email) {
                <div class="mt-6 rounded-xl border border-line bg-surface-secondary p-4">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                      Correo electrónico
                    </span>
                    @if (email.isPlaceholder) {
                      <span class="rounded border border-line bg-surface-card px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                        Placeholder configurable
                      </span>
                    }
                  </div>
                  <p class="mt-1.5 break-all font-mono text-sm font-medium text-ink-primary">
                    {{ email.displayValue }}
                  </p>
                  <div class="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      (click)="copyEmail(email)"
                      class="inline-flex items-center gap-2 rounded-lg bg-brand-violet px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <app-icon [name]="copied() ? 'check' : 'copy'" sizeClass="h-3.5 w-3.5" />
                      <span>{{ copied() ? 'Correo copiado' : 'Copiar correo' }}</span>
                    </button>

                    <button
                      type="button"
                      (click)="cvDownload.downloadCv()"
                      [disabled]="cvDownload.isChecking()"
                      class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-card px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-blue cursor-pointer"
                    >
                      <app-icon name="download" sizeClass="h-3.5 w-3.5 text-brand-blue" />
                      <span>Descargar CV</span>
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Grid de canales configurables -->
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            @for (channel of contactConfig.channels; track channel.id) {
              <a
                [href]="channel.href"
                [target]="channel.isPlaceholder || channel.id === 'email' ? null : '_blank'"
                [rel]="channel.isPlaceholder || channel.id === 'email' ? null : 'noopener noreferrer'"
                (click)="externalLinks.handleChannelClick($event, { label: channel.label, url: channel.href, isPlaceholder: channel.isPlaceholder })"
                class="surface-card-interactive group flex flex-col justify-between rounded-2xl p-5"
              >
                <div class="flex items-start justify-between gap-3">
                  <span
                    class="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-secondary text-ink-primary transition-colors group-hover:border-brand-violet group-hover:text-brand-violet"
                  >
                    <app-icon [name]="channel.icon" sizeClass="h-5 w-5" />
                  </span>

                  <div class="flex items-center gap-2">
                    @if (channel.isPlaceholder) {
                      <span
                        class="rounded-md border border-line bg-surface-secondary px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                      >
                        Por configurar
                      </span>
                    }
                    <app-icon
                      name="external-link"
                      sizeClass="h-4 w-4 text-ink-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-primary"
                    />
                  </div>
                </div>

                <div class="mt-5">
                  <p class="text-sm font-semibold text-ink-primary">
                    {{ channel.label }}
                  </p>
                  <p class="mt-1 truncate font-mono text-xs text-brand-blue">
                    {{ channel.displayValue }}
                  </p>
                  <p class="mt-2 text-xs text-ink-secondary">
                    {{ channel.helperText }}
                  </p>
                </div>
              </a>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly contactConfig = CONTACT_CONFIG;
  readonly profile = PERSONAL_PROFILE;
  readonly cvDownload = inject(CvDownloadService);
  readonly externalLinks = inject(ExternalLinkService);
  readonly copied = signal(false);

  readonly emailChannel = CONTACT_CONFIG.channels.find((c) => c.id === 'email');

  async copyEmail(channel: ContactChannel): Promise<void> {
    const ok = await this.externalLinks.copyText(
      channel.displayValue,
      'Correo electrónico',
      channel.isPlaceholder,
    );
    if (ok) {
      this.copied.set(true);
      if (typeof window !== 'undefined') {
        window.setTimeout(() => this.copied.set(false), 2400);
      }
    }
  }
}
