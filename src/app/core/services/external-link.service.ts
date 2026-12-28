import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { ToastService } from './toast.service';

/**
 * Centraliza la apertura de enlaces externos y copia al portapapeles,
 * evitando enlaces rotos cuando existen placeholders pendientes de configurar.
 */
@Injectable({
  providedIn: 'root',
})
export class ExternalLinkService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly toast = inject(ToastService);

  handleChannelClick(
    event: Event,
    options: { label: string; url: string; isPlaceholder?: boolean },
  ): void {
    if (options.isPlaceholder || options.url === '#') {
      event.preventDefault();
      this.toast.show(
        `${options.label} pendiente de configuración`,
        'Actualiza tus datos reales en src/app/core/data/portfolio.data.ts o projects.data.ts.',
        'info',
        4500,
      );
    }
  }

  async copyText(value: string, label: string, isPlaceholder = false): Promise<boolean> {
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

      this.toast.show(
        `${label} copiado`,
        isPlaceholder
          ? `${value} (placeholder configurable en portfolio.data.ts)`
          : value,
        'success',
      );
      return true;
    } catch {
      this.toast.show(
        `No se pudo copiar ${label.toLowerCase()}`,
        'Puedes seleccionarlo y copiarlo manualmente.',
        'warning',
      );
      return false;
    }
  }
}
