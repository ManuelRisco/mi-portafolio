import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface PageSeoMetadata {
  title: string;
  description: string;
  type?: 'website' | 'article';
}

/**
 * Servicio para actualizar dinámicamente título y metadatos Open Graph / Twitter
 * en cada ruta del portafolio (compatible con SSR y prerendering).
 */
@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  updateMetadata(metadata: PageSeoMetadata): void {
    const type = metadata.type ?? 'website';

    this.titleService.setTitle(metadata.title);
    this.metaService.updateTag({ name: 'description', content: metadata.description });
    this.metaService.updateTag({ property: 'og:type', content: type });
    this.metaService.updateTag({ property: 'og:title', content: metadata.title });
    this.metaService.updateTag({ property: 'og:description', content: metadata.description });
    this.metaService.updateTag({ name: 'twitter:title', content: metadata.title });
    this.metaService.updateTag({ name: 'twitter:description', content: metadata.description });
  }
}
