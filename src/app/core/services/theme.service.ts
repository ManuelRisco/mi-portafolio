import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'portfolio-theme-preference';

/**
 * Servicio centralizado para la detección, persistencia y transición visual
 * entre Light Mode, Dark Mode y sincronización automática con el sistema operativo.
 */
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private mediaQueryList: MediaQueryList | null = null;
  private initialized = false;

  readonly preference = signal<ThemePreference>('system');
  readonly systemTheme = signal<ResolvedTheme>('light');
  readonly resolvedTheme = signal<ResolvedTheme>('light');
  readonly isDark = computed(() => this.resolvedTheme() === 'dark');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        this.initializeInBrowser();
      });
    }
  }

  /**
   * Inicializa la preferencia guardada y el listener del sistema en el navegador
   * una vez completada la hidratación SSR.
   */
  initializeInBrowser(): void {
    if (this.initialized || !isPlatformBrowser(this.platformId)) {
      return;
    }
    this.initialized = true;

    const win = this.document.defaultView;
    const stored = this.readStoredPreference(win);
    this.preference.set(stored);

    if (win && typeof win.matchMedia === 'function') {
      this.mediaQueryList = win.matchMedia('(prefers-color-scheme: dark)');
      this.systemTheme.set(this.mediaQueryList.matches ? 'dark' : 'light');

      const onSystemThemeChange = (event: MediaQueryListEvent) => {
        this.systemTheme.set(event.matches ? 'dark' : 'light');
        if (this.preference() === 'system') {
          this.applyResolvedTheme(this.systemTheme());
        }
      };

      this.mediaQueryList.addEventListener('change', onSystemThemeChange);
      this.destroyRef.onDestroy(() => {
        this.mediaQueryList?.removeEventListener('change', onSystemThemeChange);
      });
    }

    const effective = this.computeResolvedTheme(stored, this.systemTheme());
    this.applyResolvedTheme(effective);
  }

  /**
   * Cambia la preferencia de tema y, si el tema efectivo cambia, ejecuta la
   * animación circular expansiva desde el botón disparador (cuando está disponible).
   */
  setPreference(next: ThemePreference, originElement?: HTMLElement | null): void {
    this.preference.set(next);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const win = this.document.defaultView;
    this.persistPreference(win, next);

    const nextResolved = this.computeResolvedTheme(next, this.systemTheme());
    if (nextResolved === this.resolvedTheme()) {
      this.applyResolvedTheme(nextResolved);
      return;
    }

    const prefersReducedMotion =
      !!win &&
      typeof win.matchMedia === 'function' &&
      win.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      prefersReducedMotion ||
      typeof this.document.startViewTransition !== 'function' ||
      !win
    ) {
      this.applyResolvedTheme(nextResolved);
      return;
    }

    const { x, y } = this.resolveOriginCoordinates(win, originElement);
    const maxX = Math.max(x, win.innerWidth - x);
    const maxY = Math.max(y, win.innerHeight - y);
    const endRadius = Math.hypot(maxX, maxY);

    const root = this.document.documentElement;
    root.classList.add('theme-transitioning');

    const transition = this.document.startViewTransition(() => {
      this.applyResolvedTheme(nextResolved);
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {
        // Fallback silencioso si la transición no puede animarse
      });

    transition.finished
      .catch(() => {
        // Ignorar cancelaciones intermedias si el usuario cambia rápido
      })
      .finally(() => {
        root.classList.remove('theme-transitioning');
      });
  }

  private computeResolvedTheme(
    pref: ThemePreference,
    system: ResolvedTheme,
  ): ResolvedTheme {
    return pref === 'system' ? system : pref;
  }

  private applyResolvedTheme(theme: ResolvedTheme): void {
    this.resolvedTheme.set(theme);
    const root = this.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  }

  private resolveOriginCoordinates(
    win: Window,
    originElement?: HTMLElement | null,
  ): { x: number; y: number } {
    if (originElement) {
      const rect = originElement.getBoundingClientRect();
      if (rect.width > 0 || rect.height > 0) {
        return {
          x: Math.round(rect.left + rect.width / 2),
          y: Math.round(rect.top + rect.height / 2),
        };
      }
    }

    return {
      x: Math.round(win.innerWidth - 48),
      y: 32,
    };
  }

  private readStoredPreference(win: Window | null): ThemePreference {
    if (!win) {
      return 'system';
    }
    try {
      const value = win.localStorage.getItem(THEME_STORAGE_KEY);
      if (value === 'system' || value === 'light' || value === 'dark') {
        return value;
      }
    } catch {
      // Storage inaccesible (p. ej. modo privado estricto)
    }
    return 'system';
  }

  private persistPreference(win: Window | null, pref: ThemePreference): void {
    if (!win) {
      return;
    }
    try {
      win.localStorage.setItem(THEME_STORAGE_KEY, pref);
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }
}
