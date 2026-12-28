import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_CONFIG, PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { CvDownloadService } from '../../core/services/cv-download.service';
import { ExternalLinkService } from '../../core/services/external-link.service';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="relative overflow-hidden border-b border-line bg-surface-primary py-16 sm:py-24 lg:py-28"
    >
      <!-- Fondo sutil geométrico -->
      <div
        class="pointer-events-none absolute inset-0 bg-tech-grid opacity-70"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl opacity-20"
        style="background: radial-gradient(circle, var(--accent-violet), transparent 70%)"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <!-- Columna protagonista -->
        <div class="lg:col-span-7">
          <div class="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface-card px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-xs">
            <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
            <span>{{ profile.location }}</span>
            <span class="text-line-strong" aria-hidden="true">·</span>
            <span class="font-mono text-[11px] text-ink-primary">{{ profile.university }}</span>
          </div>

          <p class="mt-6 text-base font-medium text-ink-secondary sm:text-lg">
            {{ profile.heroGreeting }}
          </p>

          <h1 class="mt-2 text-4xl font-extrabold tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
            <span class="bg-gradient-to-r from-ink-primary via-ink-primary to-brand-violet bg-clip-text">
              {{ profile.roleTitle }}
            </span>
          </h1>

          <p class="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {{ profile.heroDescription }}
          </p>

          <!-- Botones principales -->
          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              [routerLink]="['/']"
              fragment="proyectos"
              class="inline-flex items-center gap-2 rounded-xl bg-brand-violet px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <span>Explorar proyectos</span>
              <app-icon name="arrow-right" sizeClass="h-4 w-4" />
            </a>

            <a
              [routerLink]="['/']"
              fragment="contacto"
              class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-card px-5 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-line-strong hover:bg-surface-elevated"
            >
              <span>Contáctame</span>
            </a>

            <button
              type="button"
              (click)="cvDownload.downloadCv()"
              [disabled]="cvDownload.isChecking()"
              class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-secondary px-4 py-3 text-sm font-medium text-ink-secondary transition-colors hover:border-brand-blue hover:text-ink-primary cursor-pointer"
            >
              <app-icon name="download" sizeClass="h-4 w-4 text-brand-blue" />
              <span>Descargar CV</span>
            </button>
          </div>

          <!-- Enlaces sociales / repositorio -->
          <div class="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <span class="font-mono text-xs text-ink-secondary">Enlaces:</span>

            @if (githubChannel; as github) {
              <a
                [href]="github.href"
                [target]="github.isPlaceholder ? null : '_blank'"
                [rel]="github.isPlaceholder ? null : 'noopener noreferrer'"
                (click)="externalLinks.handleChannelClick($event, { label: github.label, url: github.href, isPlaceholder: github.isPlaceholder })"
                class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-card px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:text-brand-violet"
              >
                <app-icon name="github" sizeClass="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            }

            @if (linkedinChannel; as linkedin) {
              <a
                [href]="linkedin.href"
                [target]="linkedin.isPlaceholder ? null : '_blank'"
                [rel]="linkedin.isPlaceholder ? null : 'noopener noreferrer'"
                (click)="externalLinks.handleChannelClick($event, { label: linkedin.label, url: linkedin.href, isPlaceholder: linkedin.isPlaceholder })"
                class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-card px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:text-brand-blue"
              >
                <app-icon name="linkedin" sizeClass="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            }
          </div>
        </div>

        <!-- Elemento gráfico tecnológico sutil -->
        <div class="lg:col-span-5">
          <div class="surface-card overflow-hidden rounded-2xl">
            <div class="flex items-center justify-between border-b border-line bg-surface-secondary px-4 py-3">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="h-2.5 w-2.5 rounded-full bg-line-strong"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-line-strong"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-line-strong"></span>
              </div>
              <span class="font-mono text-[11px] text-ink-secondary">
                engineering-profile.ts
              </span>
            </div>

            <div class="space-y-4 p-5 sm:p-6">
              <div>
                <p class="font-mono text-[11px] uppercase tracking-wider text-brand-violet">
                  Especialidades técnicas
                </p>
                <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  <div class="flex items-start gap-3 rounded-xl border border-line bg-surface-secondary p-3">
                    <app-icon name="code" sizeClass="mt-0.5 h-4 w-4 shrink-0 text-brand-violet" />
                    <div>
                      <p class="text-xs font-semibold text-ink-primary">Aplicaciones Web</p>
                      <p class="mt-0.5 text-[11px] text-ink-secondary">Angular, TypeScript, Spring Boot y PHP</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 rounded-xl border border-line bg-surface-secondary p-3">
                    <app-icon name="server" sizeClass="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <div>
                      <p class="text-xs font-semibold text-ink-primary">Integración ERP &amp; Automatización</p>
                      <p class="mt-0.5 text-[11px] text-ink-secondary">Procesos CLI, alertas y reportes operativos</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 rounded-xl border border-line bg-surface-secondary p-3">
                    <app-icon name="database" sizeClass="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <div>
                      <p class="text-xs font-semibold text-ink-primary">Bases de Datos &amp; Documentos</p>
                      <p class="mt-0.5 text-[11px] text-ink-secondary">SQL Server, MariaDB, PostgreSQL, OCR y Tika</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="rounded-xl border border-line bg-surface-secondary px-4 py-3 font-mono text-xs text-ink-secondary">
                <div class="flex items-center justify-between">
                  <span>Formación</span>
                  <span class="text-ink-primary">UPN · 9.º ciclo</span>
                </div>
                <div class="mt-1.5 flex items-center justify-between">
                  <span>Complementaria</span>
                  <span class="text-ink-primary">Egg Tech · 535h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly profile = PERSONAL_PROFILE;
  readonly cvDownload = inject(CvDownloadService);
  readonly externalLinks = inject(ExternalLinkService);

  readonly githubChannel = CONTACT_CONFIG.channels.find((c) => c.id === 'github');
  readonly linkedinChannel = CONTACT_CONFIG.channels.find((c) => c.id === 'linkedin');
}
