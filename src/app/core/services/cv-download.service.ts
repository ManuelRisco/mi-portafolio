import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { PERSONAL_PROFILE } from '../data/portfolio.data';
import { AlertModalService } from './alert-modal.service';

/**
 * Gestiona la descarga directa del currículum vitae en PDF.
 */
@Injectable({
  providedIn: 'root',
})
export class CvDownloadService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly alertModal = inject(AlertModalService);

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
        this.alertModal.open({
          title: 'Currículum Vitae no disponible',
          description: `No se encontró el archivo ${PERSONAL_PROFILE.cvFileName} en public/documents/.`,
          variant: 'warning',
        });
        return;
      }

      const link = this.document.createElement('a');
      link.href = PERSONAL_PROFILE.cvPath;
      link.download = PERSONAL_PROFILE.cvFileName;
      link.rel = 'noopener';
      this.document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      this.alertModal.open({
        title: 'Error al acceder al CV',
        description: `No se pudo comprobar el archivo ${PERSONAL_PROFILE.cvFileName}. Intenta nuevamente en unos segundos.`,
        variant: 'warning',
      });
    } finally {
      this.isChecking.set(false);
    }
  }
}
