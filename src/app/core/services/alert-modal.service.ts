import { DOCUMENT } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { AlertModalState } from '../models/portfolio.model';
import { setBodyScrollLocked } from '../utils/scroll-lock.util';

/**
 * Servicio centralizado para mostrar alertas en formato modal accesible
 * ante errores inesperados de descarga de recursos.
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
    setBodyScrollLocked(this.document, this.platformId, true);
  }

  close(): void {
    this.state.set(null);
    setBodyScrollLocked(this.document, this.platformId, false);
  }
}
