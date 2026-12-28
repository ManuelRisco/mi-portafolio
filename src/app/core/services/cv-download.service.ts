import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { PERSONAL_PROFILE } from '../data/portfolio.data';
import { ToastService } from './toast.service';

/**
 * Gestiona la descarga del currículum vitae verificando si el PDF real ya fue
 * agregado en `public/documents/cv-manuel-risco.pdf`.
 */
@Injectable({
  providedIn: 'root',
})
export class CvDownloadService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly toast = inject(ToastService);

  readonly isChecking = signal(false);

  async downloadCv(): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || this.isChecking()) {
      return;
    }

    this.isChecking.set(true);
    try {
      const response = await fetch(PERSONAL_PROFILE.cvPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      const isPdf = response.ok && contentType.toLowerCase().includes('pdf');

      if (!isPdf) {
        this.toast.show(
          'CV pendiente de carga',
          'Agrega el archivo cv-manuel-risco.pdf en public/documents/ para habilitar la descarga directa.',
          'info',
          5000,
        );
        return;
      }

      const link = this.document.createElement('a');
      link.href = PERSONAL_PROFILE.cvPath;
      link.download = PERSONAL_PROFILE.cvFileName;
      link.rel = 'noopener';
      this.document.body.appendChild(link);
      link.click();
      link.remove();

      this.toast.show('Descargando CV', PERSONAL_PROFILE.cvFileName, 'success');
    } catch {
      this.toast.show(
        'No se pudo verificar el archivo CV',
        'Asegúrate de colocar cv-manuel-risco.pdf en public/documents/.',
        'warning',
      );
    } finally {
      this.isChecking.set(false);
    }
  }
}
