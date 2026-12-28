import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { CvDownloadService } from '../../core/services/cv-download.service';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { ThemeSelectorComponent } from '../../shared/components/theme-selector/theme-selector.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, IconComponent, ThemeSelectorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 border-b border-line backdrop-blur-md transition-colors"
      style="background-color: var(--navbar-bg)"
    >
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <!-- Nombre tipográfico sin icono MR -->
        <a
          [routerLink]="['/']"
          fragment="inicio"
          (click)="navigateTo($event, 'inicio')"
          class="rounded-lg py-1 pr-2 text-base font-bold tracking-tight text-ink-primary transition-colors hover:text-brand-violet sm:text-lg"
          aria-label="Inicio — Fabrizzio Risco"
        >
          {{ profile.shortName }}
        </a>

        <!-- Navegación escritorio -->
        <nav aria-label="Navegación principal" class="hidden items-center gap-1 lg:flex">
          @for (item of navItems; track item.id) {
            <a
              [routerLink]="['/']"
              [fragment]="item.fragment"
              (click)="navigateTo($event, item.fragment)"
              class="relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
              [class]="
                navState.activeSection() === item.id
                  ? 'bg-surface-elevated/80 text-ink-primary'
                  : 'text-ink-secondary hover:bg-surface-elevated/50 hover:text-ink-primary'
              "
            >
              {{ item.label }}
              @if (navState.activeSection() === item.id) {
                <span
                  class="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-brand-violet"
                  aria-hidden="true"
                ></span>
              }
            </a>
          }
        </nav>

        <!-- Acciones derechas -->
        <div class="flex items-center gap-2.5">
          <button
            type="button"
            (click)="cvDownload.downloadCv()"
            [disabled]="cvDownload.isChecking()"
            class="hidden h-9 items-center gap-1.5 rounded-lg border border-line bg-surface-card px-3.5 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:text-brand-violet disabled:opacity-60 sm:inline-flex cursor-pointer"
          >
            <app-icon name="download" sizeClass="h-4 w-4" />
            <span>Descargar CV</span>
          </button>

          <app-theme-selector />

          <button
            type="button"
            (click)="openSidebar()"
            [attr.aria-expanded]="sidebarOpen()"
            aria-controls="mobile-sidebar"
            aria-label="Abrir barra lateral de navegación"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-secondary text-ink-primary transition-colors hover:border-line-strong lg:hidden cursor-pointer"
          >
            <app-icon name="menu" sizeClass="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>

    <!-- Sidebar móvil -->
    @if (sidebarOpen()) {
      <div class="fixed inset-0 z-50 flex justify-end lg:hidden">
        <!-- Backdrop -->
        <div
          (click)="closeSidebar()"
          class="fixed inset-0 bg-black/55 backdrop-blur-xs"
          aria-hidden="true"
        ></div>

        <!-- Panel lateral derecho -->
        <aside
          id="mobile-sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Menú lateral"
          class="relative z-10 flex h-full w-72 max-w-[85vw] flex-col justify-between border-l border-line bg-surface-card p-5 shadow-2xl"
        >
          <div>
            <div class="flex items-center justify-between border-b border-line pb-4">
              <span class="text-base font-bold tracking-tight text-ink-primary">
                {{ profile.shortName }}
              </span>
              <button
                type="button"
                (click)="closeSidebar()"
                aria-label="Cerrar menú lateral"
                class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-secondary text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary cursor-pointer"
              >
                <app-icon name="x" sizeClass="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Navegación en sidebar" class="mt-5 flex flex-col gap-1.5">
              @for (item of navItems; track item.id) {
                <a
                  [routerLink]="['/']"
                  [fragment]="item.fragment"
                  (click)="navigateFromSidebar($event, item.fragment)"
                  class="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors"
                  [class]="
                    navState.activeSection() === item.id
                      ? 'bg-surface-elevated text-ink-primary font-semibold'
                      : 'text-ink-secondary hover:bg-surface-elevated/60 hover:text-ink-primary'
                  "
                >
                  <span>{{ item.label }}</span>
                  @if (navState.activeSection() === item.id) {
                    <span class="h-2 w-2 rounded-full bg-brand-violet"></span>
                  }
                </a>
              }
            </nav>
          </div>

          <div class="border-t border-line pt-4">
            <button
              type="button"
              (click)="downloadCvFromSidebar()"
              [disabled]="cvDownload.isChecking()"
              class="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-violet px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              <app-icon name="download" sizeClass="h-4 w-4" />
              <span>Descargar CV</span>
            </button>
          </div>
        </aside>
      </div>
    }
  `,
})
export class NavbarComponent {
  readonly navItems = NAV_ITEMS;
  readonly profile = PERSONAL_PROFILE;
  readonly navState = inject(NavigationStateService);
  readonly cvDownload = inject(CvDownloadService);

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly sidebarOpen = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => this.setBodyLocked(false));
  }

  openSidebar(): void {
    this.sidebarOpen.set(true);
    this.setBodyLocked(true);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
    this.setBodyLocked(false);
  }

  navigateTo(event: Event, fragment: string): void {
    event.preventDefault();
    this.navState.navigateToSection(fragment);
  }

  navigateFromSidebar(event: Event, fragment: string): void {
    event.preventDefault();
    this.closeSidebar();
    this.navState.navigateToSection(fragment);
  }

  downloadCvFromSidebar(): void {
    this.closeSidebar();
    void this.cvDownload.downloadCv();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.sidebarOpen()) {
      this.closeSidebar();
    }
  }

  private setBodyLocked(locked: boolean): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.document.body.style.overflow = locked ? 'hidden' : '';
  }
}
