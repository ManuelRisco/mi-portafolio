import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { getAdjacentProjects, getProjectBySlug } from '../../core/data/projects.data';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { SeoService } from '../../core/services/seo.service';
import { ArchitectureDiagramComponent } from '../../shared/components/architecture-diagram/architecture-diagram.component';
import { FlowDiagramComponent } from '../../shared/components/flow-diagram/flow-diagram.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { ImageGalleryComponent } from '../../shared/components/image-gallery/image-gallery.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';
import { TechnologyBadgeComponent } from '../../shared/components/technology-badge/technology-badge.component';
import { VideoShowcaseComponent } from '../../shared/components/video-showcase/video-showcase.component';

interface TocSection {
  id: string;
  label: string;
}

const TOC_SECTIONS: readonly TocSection[] = [
  { id: 'audiovisual', label: 'Videos y capturas' },
  { id: 'resumen', label: 'Resumen' },
  { id: 'funcionalidades', label: 'Funcionalidades' },
  { id: 'arquitectura', label: 'Arquitectura y flujo' },
  { id: 'tecnologias-proyecto', label: 'Tecnologías' },
];

@Component({
  selector: 'app-project-detail-page',
  imports: [
    RouterLink,
    IconComponent,
    SectionTitleComponent,
    TechIconComponent,
    TechnologyBadgeComponent,
    VideoShowcaseComponent,
    ImageGalleryComponent,
    ArchitectureDiagramComponent,
    FlowDiagramComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.page.html',
})
export class ProjectDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly navState = inject(NavigationStateService);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  readonly tocSections = TOC_SECTIONS;

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  readonly project = computed(() => getProjectBySlug(this.slug()));
  readonly adjacent = computed(() => getAdjacentProjects(this.slug()));

  constructor() {
    this.navState.setHomeActive(false);

    effect(() => {
      const current = this.project();
      if (current) {
        this.seo.updateMetadata({
          title: `${current.title} — ${PERSONAL_PROFILE.shortName}`,
          description: current.summary,
          type: 'article',
        });
      } else {
        this.seo.updateMetadata({
          title: `Proyecto no encontrado — ${PERSONAL_PROFILE.shortName}`,
          description: 'Documentación no disponible.',
          type: 'website',
        });
      }

      if (isPlatformBrowser(this.platformId) && !this.route.snapshot.fragment) {
        this.document.defaultView?.scrollTo({ top: 0 });
      }
    });
  }
}
