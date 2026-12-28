import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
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
        <!-- Logotipo tipográfico -->
        <a
          [routerLink]="['/']"
          fragment="inicio"
          (click)="closeMobileMenu()"
          class="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-none"
          aria-label="Inicio — Manuel Fabrizzio Risco Gil"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-card font-mono text-xs font-semibold tracking-tight text-ink-primary transition-colors group-hover:border-brand-violet"
          >
            {{ profile.initials }}
          </span>
          <span class="hidden text-sm font-semibold tracking-tight text-ink-primary sm:inline">
            {{ profile.shortName }}
          </span>
        </a>

        <!-- Navegación escritorio -->
        <nav aria-label="Navegación principal" class="hidden items-center gap-1 lg:flex">
          @for (item of navItems; track item.id) {
            <a
              [routerLink]="['/']"
              [fragment]="item.fragment"
              class="relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
              [class]="
                navState.activeSection() === item.id
                  ? 'text-ink-primary bg-surface-elevated/80'
                  : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-elevated/50'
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
        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="cvDownload.downloadCv()"
            [disabled]="cvDownload.isChecking()"
            class="hidden h-9 items-center gap-1.5 rounded-lg border border-line bg-surface-card px-3 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:text-brand-violet disabled:opacity-60 sm:inline-flex cursor-pointer"
          >
            <app-icon name="download" sizeClass="h-3.5 w-3.5" />
            <span>Descargar CV</span>
          </button>

          <app-theme-selector />

          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-controls="mobile-navigation"
            aria-label="Abrir menú de navegación"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-secondary text-ink-primary transition-colors hover:border-line-strong lg:hidden cursor-pointer"
          >
            <app-icon [name]="mobileMenuOpen() ? 'x' : 'menu'" sizeClass="h-4 w-4" />
          </button>
        </div>
      </div>

      <!-- Menú móvil -->
      @if (mobileMenuOpen()) {
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          class="border-t border-line bg-surface-card px-4 py-4 lg:hidden"
        >
          <div class="flex flex-col gap-1">
            @for (item of navItems; track item.id) {
              <a
                [routerLink]="['/']"
                [fragment]="item.fragment"
                (click)="closeMobileMenu()"
                class="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                [class]="
                  navState.activeSection() === item.id
                    ? 'bg-surface-elevated text-ink-primary'
                    : 'text-ink-secondary hover:bg-surface-elevated/60 hover:text-ink-primary'
                "
              >
                <span>{{ item.label }}</span>
                @if (navState.activeSection() === item.id) {
                  <span class="h-1.5 w-1.5 rounded-full bg-brand-violet"></span>
                }
              </a>
            }
          </div>

          <div class="mt-4 border-t border-line pt-4">
            <button
              type="button"
              (click)="downloadCvAndClose()"
              [disabled]="cvDownload.isChecking()"
              class="flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface-secondary px-4 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-violet cursor-pointer"
            >
              <app-icon name="download" sizeClass="h-4 w-4" />
              <span>Descargar CV</span>
            </button>
          </div>
        </nav>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly navItems = NAV_ITEMS;
  readonly profile = PERSONAL_PROFILE;
  readonly navState = inject(NavigationStateService);
  readonly cvDownload = inject(CvDownloadService);

  readonly mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  downloadCvAndClose(): void {
    this.closeMobileMenu();
    void this.cvDownload.downloadCv();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.mobileMenuOpen()) {
      this.closeMobileMenu();
    }
  }
}
