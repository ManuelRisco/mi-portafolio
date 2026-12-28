import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { AlertModalService } from './alert-modal.service';

/**
 * Centraliza la apertura de enlaces externos y copia al portapapeles
 * mostrando retroalimentación clara mediante modal de alerta.
 */
@Injectable({
  providedIn: 'root',
})
export class ExternalLinkService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly alertModal = inject(AlertModalService);

  handleChannelClick(
    event: Event,
    options: { label: string; url: string; isPlaceholder?: boolean },
  ): void {
    if (options.isPlaceholder || options.url === '#') {
      event.preventDefault();
      this.alertModal.open({
        title: `${options.label} pendiente de configuración`,
        description:
          'Actualiza el enlace real en src/app/core/data/portfolio.data.ts o projects.data.ts.',
        variant: 'info',
      });
    }
  }

  async copyText(value: string, label: string): Promise<boolean> {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    const win = this.document.defaultView;
    try {
      if (win?.navigator?.clipboard?.writeText) {
        await win.navigator.clipboard.writeText(value);
      } else {
        const textarea = this.document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        this.document.body.appendChild(textarea);
        textarea.select();
        this.document.execCommand('copy');
        textarea.remove();
      }

      this.alertModal.open({
        title: `${label} copiado`,
        description: `Se copió "${value}" al portapapeles.`,
        variant: 'success',
      });
      return true;
    } catch {
      this.alertModal.open({
        title: `No se pudo copiar ${label.toLowerCase()}`,
        description: 'Puedes seleccionarlo y copiarlo manualmente.',
        variant: 'warning',
      });
      return false;
    }
  }
}
