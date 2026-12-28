import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ThemePreference, ThemeService } from '../../../core/services/theme.service';
import { IconComponent } from '../icon/icon.component';

interface ThemeOption {
  value: ThemePreference;
  label: string;
  icon: 'monitor' | 'sun' | 'moon';
}

const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: 'light', label: 'Claro', icon: 'sun' },
  { value: 'dark', label: 'Oscuro', icon: 'moon' },
  { value: 'system', label: 'Sistema', icon: 'monitor' },
];

@Component({
  selector: 'app-theme-selector',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative">
      <button
        #triggerBtn
        type="button"
        (click)="toggleMenu()"
        [attr.aria-expanded]="isOpen()"
        aria-haspopup="menu"
        aria-label="Cambiar apariencia"
        class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface-secondary px-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-line-strong cursor-pointer"
      >
        <app-icon [name]="activeIcon()" sizeClass="h-4 w-4" />
        <span class="hidden sm:inline">{{ activeOption().label }}</span>
        <app-icon name="chevron-down" sizeClass="h-3.5 w-3.5 opacity-70" />
      </button>

      @if (isOpen()) {
        <div
          role="menu"
          aria-label="Opciones de apariencia"
          class="absolute right-0 mt-2 w-40 origin-top-right rounded-xl border border-line bg-surface-card p-1.5 shadow-lg z-50"
        >
          @for (option of options; track option.value) {
            <button
              type="button"
              role="menuitemradio"
              [attr.aria-checked]="themeService.preference() === option.value"
              (click)="selectTheme(option.value)"
              class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer"
              [class]="
                themeService.preference() === option.value
                  ? 'bg-surface-elevated text-ink-primary font-semibold'
                  : 'text-ink-secondary hover:bg-surface-elevated/70 hover:text-ink-primary'
              "
            >
              <span class="flex items-center gap-2.5">
                <app-icon
                  [name]="option.icon"
                  [sizeClass]="
                    themeService.preference() === option.value
                      ? 'h-4 w-4 text-brand-violet'
                      : 'h-4 w-4'
                  "
                />
                <span>{{ option.label }}</span>
              </span>
              @if (themeService.preference() === option.value) {
                <app-icon name="check" sizeClass="h-3.5 w-3.5 text-brand-violet shrink-0" />
              }
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class ThemeSelectorComponent {
  readonly themeService = inject(ThemeService);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly triggerBtn = viewChild<ElementRef<HTMLButtonElement>>('triggerBtn');

  readonly options = THEME_OPTIONS;
  readonly isOpen = signal(false);

  readonly activeOption = computed(
    () =>
      this.options.find((item) => item.value === this.themeService.preference()) ??
      this.options[2],
  );

  readonly activeIcon = computed(() => {
    const pref = this.themeService.preference();
    if (pref === 'system') {
      return this.themeService.isDark() ? 'moon' : 'sun';
    }
    return pref === 'dark' ? 'moon' : 'sun';
  });

  toggleMenu(): void {
    this.isOpen.update((open) => !open);
  }

  selectTheme(preference: ThemePreference): void {
    const origin = this.triggerBtn()?.nativeElement ?? null;
    this.isOpen.set(false);
    this.themeService.setPreference(preference, origin);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) {
      this.isOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }
}
