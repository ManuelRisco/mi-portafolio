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
import { ExternalLinkService } from '../../core/services/external-link.service';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { SeoService } from '../../core/services/seo.service';
import { ArchitectureDiagramComponent } from '../../shared/components/architecture-diagram/architecture-diagram.component';
import { FlowDiagramComponent } from '../../shared/components/flow-diagram/flow-diagram.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { ImageGalleryComponent } from '../../shared/components/image-gallery/image-gallery.component';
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
    TechIconComponent,
    TechnologyBadgeComponent,
    VideoShowcaseComponent,
    ImageGalleryComponent,
    ArchitectureDiagramComponent,
    FlowDiagramComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (project(); as item) {
      <article class="bg-surface-primary pb-20">
        <!-- Encabezado compacto -->
        <header class="border-b border-line bg-surface-secondary py-10 sm:py-14">
          <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <a
                [routerLink]="['/']"
                fragment="proyectos"
                class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-card px-5 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:bg-brand-violet hover:text-white"
              >
                <app-icon name="arrow-left" sizeClass="h-4 w-4" />
                <span>Volver al portafolio</span>
              </a>

              <span class="rounded-full border border-line bg-surface-card px-3 py-1 font-mono text-xs font-medium text-brand-violet">
                {{ item.architectureType }}
              </span>
            </div>

            <div class="mt-8 max-w-4xl">
              <h1 class="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:text-5xl">
                {{ item.title }}
              </h1>

              <p class="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                {{ item.summary }}
              </p>

              <div class="mt-6 flex flex-wrap items-center gap-2.5">
                @for (tech of item.allTechnologies; track tech.name) {
                  <app-technology-badge
                    [name]="tech.name"
                    [iconKey]="tech.iconKey"
                    size="md"
                  />
                }
              </div>

              @if (item.externalLinks.length) {
                <div class="mt-6 flex flex-wrap items-center gap-3">
                  @for (link of item.externalLinks; track link.label) {
                    <a
                      [href]="link.url"
                      [target]="link.isPlaceholder ? null : '_blank'"
                      [rel]="link.isPlaceholder ? null : 'noopener noreferrer'"
                      (click)="externalLinks.handleChannelClick($event, { label: link.label, url: link.url, isPlaceholder: link.isPlaceholder })"
                      class="inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface-card px-5 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:text-brand-violet"
                    >
                      @if (link.kind === 'github') {
                        <span class="inline-flex h-5 w-5 shrink-0 overflow-hidden rounded-md">
                          <app-tech-icon iconKey="github" sizeClass="h-full w-full" />
                        </span>
                      } @else {
                        <app-icon name="external-link" sizeClass="h-4 w-4" />
                      }
                      <span>{{ link.label }}</span>
                    </a>
                  }
                </div>
              }
            </div>
          </div>
        </header>

        <!-- Contenido visual primero + ficha técnica -->
        <div class="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <!-- Índice lateral en escritorio -->
          <aside class="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Índice del proyecto"
              class="surface-card sticky top-24 rounded-2xl p-4"
            >
              <p class="font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Secciones
              </p>
              <ul class="mt-3 space-y-1">
                @for (section of tocSections; track section.id) {
                  <li>
                    <a
                      [routerLink]="['/proyectos', item.slug]"
                      [fragment]="section.id"
                      class="block rounded-lg px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink-primary"
                    >
                      {{ section.label }}
                    </a>
                  </li>
                }
              </ul>
            </nav>
          </aside>

          <!-- Columna principal -->
          <div class="space-y-14 lg:col-span-9">
            <!-- 1. Videos y Galería (Protagonista audiovisual) -->
            <section id="audiovisual" class="space-y-8">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet sm:text-sm">
                  01 / Contenido visual
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary sm:text-3xl">
                  Videos y capturas del sistema
                </h2>
              </div>

              <div class="space-y-4">
                <h3 class="text-lg font-semibold text-ink-primary">
                  Video demostrativo
                </h3>
                <app-video-showcase [videos]="item.videos" />
              </div>

              <div class="space-y-4">
                <h3 class="text-lg font-semibold text-ink-primary">
                  Galería de pantallas
                </h3>
                <app-image-gallery [items]="item.gallery" />
              </div>
            </section>

            <!-- 2. Resumen conciso -->
            <section id="resumen" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet sm:text-sm">
                  02 / Descripción
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary sm:text-3xl">
                  Qué resuelve este proyecto
                </h2>
              </div>

              <div class="surface-card rounded-2xl p-6">
                <p class="text-base leading-relaxed text-ink-secondary">
                  {{ item.overview }}
                </p>
              </div>

              <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div class="surface-card rounded-2xl p-6">
                  <h3 class="text-base font-semibold text-ink-primary">Problema</h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {{ item.problem }}
                  </p>
                </div>
                <div class="surface-card rounded-2xl p-6">
                  <h3 class="text-base font-semibold text-ink-primary">Solución</h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {{ item.solution }}
                  </p>
                </div>
              </div>
            </section>

            <!-- 3. Funcionalidades -->
            <section id="funcionalidades" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet sm:text-sm">
                  03 / Capacidades
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary sm:text-3xl">
                  Funcionalidades principales
                </h2>
              </div>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                @for (feature of item.features; track feature.title) {
                  <div class="surface-card flex items-start gap-3.5 rounded-2xl p-5">
                    <span
                      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary text-brand-violet"
                    >
                      <app-icon [name]="feature.icon" sizeClass="h-6 w-6" />
                    </span>
                    <div>
                      <h3 class="text-base font-semibold text-ink-primary">
                        {{ feature.title }}
                      </h3>
                      <p class="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {{ feature.description }}
                      </p>
                    </div>
                  </div>
                }
              </div>
            </section>

            <!-- 4. Arquitectura y flujo principal -->
            <section id="arquitectura" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet sm:text-sm">
                  04 / Arquitectura y flujo
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary sm:text-3xl">
                  Diseño técnico del sistema
                </h2>
              </div>

              <app-architecture-diagram [spec]="item.architectureDiagram" />
              <app-flow-diagram [flow]="item.flowDiagram" />
            </section>

            <!-- 5. Tecnologías -->
            <section id="tecnologias-proyecto" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet sm:text-sm">
                  05 / Stack técnico
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary sm:text-3xl">
                  Tecnologías utilizadas
                </h2>
              </div>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                @for (tech of item.allTechnologies; track tech.name) {
                  <div class="surface-card flex flex-col justify-between gap-2.5 rounded-xl p-5">
                    <div class="w-fit">
                      <app-technology-badge
                        [name]="tech.name"
                        [iconKey]="tech.iconKey"
                        size="md"
                      />
                    </div>
                    @if (tech.role) {
                      <p class="text-sm leading-relaxed text-ink-secondary">
                        {{ tech.role }}
                      </p>
                    }
                  </div>
                }
              </div>
            </section>

            <!-- Navegación inferior -->
            <footer class="border-t border-line pt-10">
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                @if (adjacent().previous; as prevProject) {
                  <a
                    [routerLink]="['/proyectos', prevProject.slug]"
                    class="surface-card-interactive group flex flex-col justify-between rounded-2xl p-5"
                  >
                    <span class="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                      <app-icon name="arrow-left" sizeClass="h-3.5 w-3.5" />
                      Proyecto anterior
                    </span>
                    <span class="mt-2 text-base font-semibold text-ink-primary transition-colors group-hover:text-brand-violet">
                      {{ prevProject.shortTitle }}
                    </span>
                  </a>
                } @else {
                  <div class="hidden sm:block"></div>
                }

                @if (adjacent().next; as nextProject) {
                  <a
                    [routerLink]="['/proyectos', nextProject.slug]"
                    class="surface-card-interactive group flex flex-col justify-between rounded-2xl p-5 text-right"
                  >
                    <span class="inline-flex items-center justify-end gap-1.5 font-mono text-xs text-ink-secondary">
                      Proyecto siguiente
                      <app-icon name="arrow-right" sizeClass="h-3.5 w-3.5" />
                    </span>
                    <span class="mt-2 text-base font-semibold text-ink-primary transition-colors group-hover:text-brand-violet">
                      {{ nextProject.shortTitle }}
                    </span>
                  </a>
                }
              </div>
            </footer>
          </div>
        </div>
      </article>
    } @else {
      <section class="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
        <span class="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface-card text-brand-violet">
          <app-icon name="alert-circle" sizeClass="h-6 w-6" />
        </span>
        <h1 class="mt-5 text-2xl font-bold text-ink-primary">
          Proyecto no encontrado
        </h1>
        <p class="mt-2 text-base text-ink-secondary">
          El proyecto solicitado no existe. Puedes regresar a la sección de sistemas desarrollados.
        </p>
        <a
          [routerLink]="['/']"
          fragment="proyectos"
          class="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-violet px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <app-icon name="arrow-left" sizeClass="h-4 w-4" />
          <span>Volver a proyectos</span>
        </a>
      </section>
    }
  `,
})
export class ProjectDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly navState = inject(NavigationStateService);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  readonly externalLinks = inject(ExternalLinkService);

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
