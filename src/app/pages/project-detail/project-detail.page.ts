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
import { TechnologyBadgeComponent } from '../../shared/components/technology-badge/technology-badge.component';

interface TocSection {
  id: string;
  label: string;
}

const TOC_SECTIONS: readonly TocSection[] = [
  { id: 'resumen', label: 'Resumen y objetivos' },
  { id: 'funcionalidades', label: 'Funcionalidades' },
  { id: 'arquitectura', label: 'Arquitectura y módulos' },
  { id: 'flujos', label: 'Flujos y operación' },
  { id: 'galeria', label: 'Galería de capturas' },
  { id: 'tecnologias-proyecto', label: 'Tecnologías' },
  { id: 'decisiones', label: 'Decisiones y desafíos' },
];

@Component({
  selector: 'app-project-detail-page',
  imports: [
    RouterLink,
    IconComponent,
    TechnologyBadgeComponent,
    ArchitectureDiagramComponent,
    FlowDiagramComponent,
    ImageGalleryComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (project(); as item) {
      <article class="bg-surface-primary pb-20">
        <!-- A. Encabezado del proyecto -->
        <header class="border-b border-line bg-surface-secondary py-12 sm:py-16">
          <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <a
                [routerLink]="['/']"
                fragment="proyectos"
                class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-card px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:text-brand-violet"
              >
                <app-icon name="arrow-left" sizeClass="h-3.5 w-3.5" />
                <span>Volver al portafolio</span>
              </a>

              <span class="font-mono text-xs text-ink-secondary">
                Proyecto 0{{ item.order }} · /proyectos/{{ item.slug }}
              </span>
            </div>

            <div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div class="lg:col-span-7">
                <span
                  class="inline-flex items-center rounded-full border border-line bg-surface-card px-3 py-1 text-xs font-medium text-brand-violet"
                >
                  {{ item.category }}
                </span>

                <h1 class="mt-4 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                  {{ item.title }}
                </h1>

                <p class="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {{ item.summary }}
                </p>

                @if (item.academicCaseStudyNote) {
                  <div class="mt-5 flex items-start gap-2.5 rounded-xl border border-line bg-surface-card p-3.5 text-xs leading-relaxed text-ink-secondary">
                    <app-icon name="info" sizeClass="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <span>{{ item.academicCaseStudyNote }}</span>
                  </div>
                }

                <!-- Tecnologías principales -->
                <div class="mt-6 flex flex-wrap gap-2">
                  @for (tech of item.primaryTechnologies; track tech.name) {
                    <app-technology-badge
                      [name]="tech.name"
                      [iconKey]="tech.iconKey"
                      size="md"
                    />
                  }
                </div>

                <!-- Enlaces externos -->
                @if (item.externalLinks.length) {
                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    @for (link of item.externalLinks; track link.label) {
                      <a
                        [href]="link.url"
                        [target]="link.isPlaceholder ? null : '_blank'"
                        [rel]="link.isPlaceholder ? null : 'noopener noreferrer'"
                        (click)="externalLinks.handleChannelClick($event, { label: link.label, url: link.url, isPlaceholder: link.isPlaceholder })"
                        class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-card px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-violet hover:text-brand-violet"
                      >
                        <app-icon
                          [name]="link.kind === 'github' ? 'github' : 'external-link'"
                          sizeClass="h-4 w-4"
                        />
                        <span>{{ link.label }}</span>
                      </a>
                    }
                  </div>
                }
              </div>

              <!-- Imagen principal o portada técnica -->
              <div class="lg:col-span-5">
                <div class="surface-card overflow-hidden rounded-2xl">
                  <div class="aspect-[16/10] w-full bg-surface-primary">
                    @if (!item.coverIsPlaceholder) {
                      <img
                        [src]="item.coverImage"
                        [alt]="item.coverAlt"
                        class="h-full w-full object-cover"
                      />
                    } @else {
                      <div class="flex h-full w-full flex-col justify-between bg-tech-grid p-5">
                        <div class="flex items-center justify-between gap-2">
                          <span class="rounded border border-line bg-surface-card px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
                            Documentación Técnica
                          </span>
                          <span class="font-mono text-[11px] text-brand-blue">
                            {{ item.allTechnologies.length }} tecnologías
                          </span>
                        </div>
                        <div class="my-auto text-center">
                          <p class="text-sm font-semibold text-ink-primary">
                            Imagen principal pendiente
                          </p>
                          <p class="mt-1 text-xs text-ink-secondary">
                            Coloca la portada real en:
                          </p>
                          <code class="mt-2 inline-block rounded border border-line bg-surface-card px-2.5 py-1 font-mono text-[11px] text-ink-primary">
                            public{{ item.coverImage }}
                          </code>
                        </div>
                        <div class="flex items-center justify-between text-[11px] text-ink-secondary">
                          <span>{{ item.features.length }} funcionalidades</span>
                          <span>{{ item.flowDiagrams.length }} diagramas de flujo</span>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- Cuerpo de documentación técnica con índice lateral -->
        <div class="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <!-- Índice lateral fijo en escritorio -->
          <aside class="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Índice de documentación"
              class="surface-card sticky top-24 rounded-2xl p-4"
            >
              <p class="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                Contenido técnico
              </p>
              <ul class="mt-3 space-y-1">
                @for (section of tocSections; track section.id) {
                  <li>
                    <a
                      [routerLink]="['/proyectos', item.slug]"
                      [fragment]="section.id"
                      class="block rounded-lg px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink-primary"
                    >
                      {{ section.label }}
                    </a>
                  </li>
                }
              </ul>
            </nav>
          </aside>

          <!-- Columna principal de documentación -->
          <div class="space-y-14 lg:col-span-9">
            <!-- B. Resumen del proyecto -->
            <section id="resumen" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet">
                  01 / Resumen del proyecto
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary">
                  Presentación, problema y solución
                </h2>
              </div>

              <div class="surface-card rounded-2xl p-6 space-y-4">
                <h3 class="text-base font-semibold text-ink-primary">Presentación general</h3>
                <p class="text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {{ item.overview }}
                </p>
              </div>

              <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div class="surface-card rounded-2xl p-6">
                  <h3 class="text-base font-semibold text-ink-primary">Problema que resuelve</h3>
                  <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {{ item.problem }}
                  </p>
                </div>
                <div class="surface-card rounded-2xl p-6">
                  <h3 class="text-base font-semibold text-ink-primary">Solución implementada</h3>
                  <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {{ item.solution }}
                  </p>
                </div>
              </div>

              <div class="surface-card rounded-2xl p-6">
                <h3 class="text-base font-semibold text-ink-primary">Objetivos del sistema</h3>
                <ul class="mt-3 space-y-2.5">
                  @for (objective of item.objectives; track objective) {
                    <li class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                      <app-icon name="check" sizeClass="mt-0.5 h-4 w-4 shrink-0 text-brand-violet" />
                      <span>{{ objective }}</span>
                    </li>
                  }
                </ul>
              </div>
            </section>

            <!-- C. Funcionalidades -->
            <section id="funcionalidades" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet">
                  02 / Capacidades
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary">
                  Funcionalidades principales
                </h2>
              </div>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                @for (feature of item.features; track feature.title) {
                  <div class="surface-card flex items-start gap-3.5 rounded-2xl p-5">
                    <span
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary text-brand-violet"
                    >
                      <app-icon [name]="feature.icon" sizeClass="h-4 w-4" />
                    </span>
                    <div>
                      <h3 class="text-sm font-semibold text-ink-primary">
                        {{ feature.title }}
                      </h3>
                      <p class="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                        {{ feature.description }}
                      </p>
                    </div>
                  </div>
                }
              </div>
            </section>

            <!-- D. Arquitectura del sistema -->
            <section id="arquitectura" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet">
                  03 / Arquitectura del sistema
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary">
                  Componentes, comunicación y módulos
                </h2>
              </div>

              <app-architecture-diagram [spec]="item.architectureDiagram" />

              <div class="surface-card rounded-2xl p-6 space-y-3">
                <h3 class="text-base font-semibold text-ink-primary">
                  Descripción de la arquitectura
                </h3>
                @for (paragraph of item.architectureSummary; track paragraph) {
                  <p class="text-sm leading-relaxed text-ink-secondary">
                    {{ paragraph }}
                  </p>
                }
              </div>

              <div>
                <h3 class="mb-3 text-base font-semibold text-ink-primary">
                  Módulos del sistema
                </h3>
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  @for (mod of item.modules; track mod.name) {
                    <div class="surface-card rounded-xl p-4">
                      <span class="font-mono text-[11px] text-brand-blue">
                        {{ mod.layer }}
                      </span>
                      <h4 class="mt-1 text-sm font-semibold text-ink-primary">
                        {{ mod.name }}
                      </h4>
                      <p class="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {{ mod.description }}
                      </p>
                    </div>
                  }
                </div>
              </div>
            </section>

            <!-- E. Flujos de funcionamiento y secciones especializadas -->
            <section id="flujos" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet">
                  04 / Flujos de funcionamiento
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary">
                  Secuencias operativas y detalles técnicos
                </h2>
              </div>

              @for (flow of item.flowDiagrams; track flow.id) {
                <app-flow-diagram [flow]="flow" />
              }

              @for (section of item.deepDiveSections; track section.id) {
                <div class="surface-card rounded-2xl p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-base font-semibold text-ink-primary">
                      {{ section.title }}
                    </h3>
                    @if (section.badge) {
                      <span
                        class="rounded-md border border-line bg-surface-secondary px-2.5 py-0.5 font-mono text-[11px] text-brand-violet"
                      >
                        {{ section.badge }}
                      </span>
                    }
                  </div>

                  <div class="mt-3 space-y-2.5">
                    @for (p of section.paragraphs; track p) {
                      <p class="text-sm leading-relaxed text-ink-secondary">
                        {{ p }}
                      </p>
                    }
                  </div>

                  @if (section.bullets?.length) {
                    <ul class="mt-4 space-y-2">
                      @for (bullet of section.bullets; track bullet) {
                        <li class="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"></span>
                          <span>{{ bullet }}</span>
                        </li>
                      }
                    </ul>
                  }

                  @if (section.pendingNote) {
                    <div class="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-surface-secondary p-3.5 text-xs text-ink-secondary">
                      <app-icon name="info" sizeClass="mt-0.5 h-4 w-4 shrink-0 text-brand-violet" />
                      <span>{{ section.pendingNote }}</span>
                    </div>
                  }
                </div>
              }
            </section>

            <!-- F. Galería de imágenes -->
            <section id="galeria" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet">
                  05 / Galería visual
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary">
                  Capturas y vistas del sistema
                </h2>
                <p class="mt-1 text-sm text-ink-secondary">
                  Haz clic en cualquier tarjeta para abrir el visor ampliado con navegación por teclado o gestos.
                </p>
              </div>

              <app-image-gallery [items]="item.gallery" />
            </section>

            <!-- G. Tecnologías -->
            <section id="tecnologias-proyecto" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet">
                  06 / Stack técnico
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary">
                  Tecnologías utilizadas
                </h2>
              </div>

              <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                @for (tech of item.allTechnologies; track tech.name) {
                  <div class="surface-card flex flex-col justify-between gap-2 rounded-xl p-4">
                    <div class="w-fit">
                      <app-technology-badge
                        [name]="tech.name"
                        [iconKey]="tech.iconKey"
                        size="md"
                      />
                    </div>
                    @if (tech.role) {
                      <p class="text-xs leading-relaxed text-ink-secondary">
                        {{ tech.role }}
                      </p>
                    }
                  </div>
                }
              </div>
            </section>

            <!-- H. Decisiones técnicas y desafíos -->
            <section id="decisiones" class="space-y-6">
              <div>
                <p class="font-mono text-xs uppercase tracking-widest text-brand-violet">
                  07 / Ingeniería
                </p>
                <h2 class="mt-1.5 text-2xl font-bold text-ink-primary">
                  Decisiones técnicas y desafíos
                </h2>
              </div>

              <div class="space-y-4">
                @for (decision of item.technicalDecisions; track decision.title) {
                  <div class="surface-card rounded-2xl p-6">
                    <h3 class="text-base font-semibold text-ink-primary">
                      {{ decision.title }}
                    </h3>
                    <div class="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p class="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                          Contexto
                        </p>
                        <p class="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {{ decision.context }}
                        </p>
                      </div>
                      <div>
                        <p class="font-mono text-[11px] uppercase tracking-wider text-brand-blue">
                          Decisión aplicada
                        </p>
                        <p class="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {{ decision.decision }}
                        </p>
                      </div>
                    </div>
                    @if (decision.tradeoff) {
                      <p class="mt-3 border-t border-line pt-3 text-xs text-ink-secondary">
                        <strong class="text-ink-primary">Consideración:</strong>
                        {{ decision.tradeoff }}
                      </p>
                    }
                  </div>
                }
              </div>

              <div class="surface-card rounded-2xl p-6">
                <h3 class="text-base font-semibold text-ink-primary">
                  Desafíos técnicos abordados
                </h3>
                <ul class="mt-3 space-y-2.5">
                  @for (challenge of item.challenges; track challenge) {
                    <li class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                      <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-violet"></span>
                      <span>{{ challenge }}</span>
                    </li>
                  }
                </ul>
              </div>
            </section>

            <!-- I. Navegación inferior -->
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
                    <span class="mt-2 text-sm font-semibold text-ink-primary group-hover:text-brand-violet transition-colors">
                      {{ prevProject.title }}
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
                    <span class="mt-2 text-sm font-semibold text-ink-primary group-hover:text-brand-violet transition-colors">
                      {{ nextProject.title }}
                    </span>
                  </a>
                }
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
                <a
                  [routerLink]="['/']"
                  fragment="proyectos"
                  class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-card px-4 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-violet"
                >
                  <app-icon name="arrow-left" sizeClass="h-4 w-4" />
                  <span>Volver al portafolio</span>
                </a>

                <div class="flex flex-wrap gap-2.5">
                  @for (link of item.externalLinks; track link.label) {
                    <a
                      [href]="link.url"
                      [target]="link.isPlaceholder ? null : '_blank'"
                      [rel]="link.isPlaceholder ? null : 'noopener noreferrer'"
                      (click)="externalLinks.handleChannelClick($event, { label: link.label, url: link.url, isPlaceholder: link.isPlaceholder })"
                      class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-secondary px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-blue"
                    >
                      <app-icon
                        [name]="link.kind === 'github' ? 'github' : 'external-link'"
                        sizeClass="h-4 w-4"
                      />
                      <span>{{ link.label }}</span>
                    </a>
                  }
                </div>
              </div>
            </footer>
          </div>
        </div>
      </article>
    } @else {
      <!-- Proyecto no encontrado -->
      <section class="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
        <span class="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface-card text-brand-violet">
          <app-icon name="alert-circle" sizeClass="h-6 w-6" />
        </span>
        <h1 class="mt-5 text-2xl font-bold text-ink-primary">
          Proyecto no encontrado
        </h1>
        <p class="mt-2 text-sm text-ink-secondary">
          La documentación solicitada no existe o fue movida. Puedes explorar los cuatro proyectos publicados desde la página principal.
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
          description: 'Documentación técnica no disponible.',
          type: 'website',
        });
      }

      if (isPlatformBrowser(this.platformId) && !this.route.snapshot.fragment) {
        this.document.defaultView?.scrollTo({ top: 0 });
      }
    });
  }
}
