import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { AlertModalState } from '../models/portfolio.model';

/**
 * Servicio centralizado para mostrar alertas en formato modal accesible
 * (descarga de CV, copia de correo y avisos de acción).
 */
@Injectable({
  providedIn: 'root',
})
export class AlertModalService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  readonly state = signal<AlertModalState | null>(null);

  open(config: AlertModalState): void {
    this.state.set({
      confirmLabel: 'Entendido',
      ...config,
    });
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.style.overflow = 'hidden';
    }
  }

  close(): void {
    this.state.set(null);
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.style.overflow = '';
    }
  }
}
