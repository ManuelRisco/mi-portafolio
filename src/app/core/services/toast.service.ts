import { Injectable, signal } from '@angular/core';
import { ToastMessage } from '../models/portfolio.model';

/**
 * Servicio reactivo para mostrar avisos no intrusivos en pantalla.
 */
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private nextId = 1;
  readonly toasts = signal<ToastMessage[]>([]);

  show(
    title: string,
    description?: string,
    variant: ToastMessage['variant'] = 'info',
    durationMs = 3600,
  ): void {
    const id = this.nextId++;
    const message: ToastMessage = { id, title, description, variant };
    this.toasts.update((current) => [...current, message]);

    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        this.dismiss(id);
      }, durationMs);
    }
  }

  dismiss(id: number): void {
    this.toasts.update((current) => current.filter((item) => item.id !== id));
  }
}
