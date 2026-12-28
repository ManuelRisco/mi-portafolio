import { Injectable, signal } from '@angular/core';

/**
 * Mantiene sincronizada la sección activa visible en la página principal
 * para reflejarla en la barra de navegación.
 */
@Injectable({
  providedIn: 'root',
})
export class NavigationStateService {
  readonly activeSection = signal<string>('inicio');
  readonly isHomeActive = signal<boolean>(true);

  setActiveSection(sectionId: string): void {
    this.activeSection.set(sectionId);
  }

  setHomeActive(isHome: boolean): void {
    this.isHomeActive.set(isHome);
    if (!isHome) {
      this.activeSection.set('proyectos');
    }
  }
}
