import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { THEME_STORAGE_KEY, ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  let doc: Document;
  let systemDark = false;
  let reducedMotion = false;
  let changeListeners: Array<(e: MediaQueryListEvent) => void> = [];

  beforeEach(() => {
    systemDark = false;
    reducedMotion = false;
    changeListeners = [];
    window.localStorage.clear();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: (query: string) => ({
        matches: query.includes('prefers-color-scheme: dark')
          ? systemDark
          : query.includes('prefers-reduced-motion: reduce')
            ? reducedMotion
            : false,
        media: query,
        onchange: null,
        addEventListener: (_event: string, listener: (e: MediaQueryListEvent) => void) => {
          if (query.includes('prefers-color-scheme: dark')) {
            changeListeners.push(listener);
          }
        },
        removeEventListener: (_event: string, listener: (e: MediaQueryListEvent) => void) => {
          changeListeners = changeListeners.filter((l) => l !== listener);
        },
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }),
    });

    TestBed.configureTestingModule({});
    doc = TestBed.inject(DOCUMENT);
    doc.documentElement.classList.remove('dark', 'theme-transitioning');
    service = TestBed.inject(ThemeService);
  });

  it('should detect system dark preference and update when OS preference changes in system mode', () => {
    systemDark = true;
    service.initializeInBrowser();

    expect(service.preference()).toBe('system');
    expect(service.resolvedTheme()).toBe('dark');
    expect(doc.documentElement.classList.contains('dark')).toBe(true);

    for (const listener of changeListeners) {
      listener({ matches: false } as MediaQueryListEvent);
    }

    expect(service.resolvedTheme()).toBe('light');
    expect(doc.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should persist manual selection in localStorage and re-sync when returning to system', () => {
    systemDark = false;
    service.initializeInBrowser();

    service.setPreference('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(doc.documentElement.classList.contains('dark')).toBe(true);

    service.setPreference('system');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('system');
    expect(service.resolvedTheme()).toBe('light');
    expect(doc.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should skip startViewTransition when prefers-reduced-motion is enabled', () => {
    reducedMotion = true;
    let transitionCalled = false;
    (doc as unknown as Record<string, unknown>)['startViewTransition'] = () => {
      transitionCalled = true;
      return {
        ready: Promise.resolve(),
        finished: Promise.resolve(),
      };
    };

    service.initializeInBrowser();
    service.setPreference('dark');

    expect(transitionCalled).toBe(false);
    expect(service.resolvedTheme()).toBe('dark');
    delete (doc as unknown as Record<string, unknown>)['startViewTransition'];
  });

  it('should call startViewTransition when supported and motion is allowed', () => {
    reducedMotion = false;
    let transitionCalled = false;
    (doc as unknown as Record<string, unknown>)['startViewTransition'] = (cb: () => void) => {
      transitionCalled = true;
      cb();
      return {
        ready: Promise.resolve(),
        finished: Promise.resolve(),
      };
    };

    const button = doc.createElement('button');
    service.initializeInBrowser();
    service.setPreference('dark', button);

    expect(transitionCalled).toBe(true);
    expect(service.resolvedTheme()).toBe('dark');
    delete (doc as unknown as Record<string, unknown>)['startViewTransition'];
  });
});
