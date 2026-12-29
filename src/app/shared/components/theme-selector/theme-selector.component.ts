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
  templateUrl: './theme-selector.component.html',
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
