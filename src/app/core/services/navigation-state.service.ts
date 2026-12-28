import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Sincroniza la sección activa en la barra de navegación y aplica un enfoque visual
 * temporal (spotlight) exclusivamente cuando el usuario navega mediante botones/enlaces.
 */
@Injectable({
  providedIn: 'root',
})
export class NavigationStateService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);

  private highlightTimer: number | null = null;
  private pendingButtonHighlight: string | null = null;

  readonly activeSection = signal<string>('inicio');
  readonly isHomeActive = signal<boolean>(true);
  readonly highlightedSection = signal<string | null>(null);

  setActiveSection(sectionId: string): void {
    this.activeSection.set(sectionId);
  }

  setHomeActive(isHome: boolean): void {
    this.isHomeActive.set(isHome);
    if (!isHome) {
      this.activeSection.set('proyectos');
    }
  }

  navigateToSection(sectionId: string): void {
    this.activeSection.set(sectionId);

    if (this.isHomeActive() && isPlatformBrowser(this.platformId)) {
      const target = this.document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      void this.router.navigate(['/'], {
        fragment: sectionId,
        replaceUrl: true,
      });
      this.triggerHighlight(sectionId);
      return;
    }

    this.pendingButtonHighlight = sectionId;
    void this.router.navigate(['/'], { fragment: sectionId });
  }

  consumePendingHighlight(): string | null {
    const pending = this.pendingButtonHighlight;
    this.pendingButtonHighlight = null;
    return pending;
  }

  triggerHighlight(sectionId: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.highlightTimer !== null) {
      window.clearTimeout(this.highlightTimer);
      this.highlightTimer = null;
    }

    // Reinicia brevemente para que el efecto se dispare incluso al pulsar la misma sección
    this.highlightedSection.set(null);
    window.requestAnimationFrame(() => {
      this.highlightedSection.set(sectionId);
      this.highlightTimer = window.setTimeout(() => {
        this.highlightedSection.set(null);
        this.highlightTimer = null;
      }, 2200);
    });
  }
}
