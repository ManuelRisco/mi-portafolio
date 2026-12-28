import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  PLATFORM_ID,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { ProjectGalleryItem } from '../../../core/models/project.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-image-gallery',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <!-- Cuadrícula de miniaturas -->
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        @for (item of items(); track item.id; let idx = $index) {
          <button
            type="button"
            (click)="openLightbox(idx)"
            class="surface-card-interactive group flex flex-col overflow-hidden rounded-2xl text-left cursor-pointer"
            [attr.aria-label]="'Ampliar vista: ' + item.title"
          >
            <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-secondary">
              @if (!item.isPlaceholder) {
                <img
                  [src]="item.src"
                  [alt]="item.alt"
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              } @else {
                <!-- Placeholder técnico elegante sin capturas ficticias -->
                <div class="flex h-full w-full flex-col justify-between bg-tech-grid p-4 sm:p-5">
                  <div class="flex items-center justify-between gap-2">
                    <span
                      class="rounded-md border border-line bg-surface-card px-2 py-0.5 font-mono text-[11px] text-brand-violet"
                    >
                      {{ item.moduleLabel }}
                    </span>
                    <span
                      class="inline-flex items-center gap-1 rounded-md border border-line bg-surface-card px-2 py-0.5 text-[11px] text-ink-secondary"
                    >
                      <app-icon name="zoom-in" sizeClass="h-3 w-3" />
                      Ampliar
                    </span>
                  </div>

                  <div class="my-auto flex flex-col items-center justify-center gap-2 text-center">
                    <div
                      class="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-card text-ink-secondary"
                    >
                      <app-icon name="image" sizeClass="h-5 w-5" />
                    </div>
                    <p class="text-xs font-medium text-ink-primary">
                      Espacio reservado para captura real
                    </p>
                    <code
                      class="max-w-full truncate rounded border border-line bg-surface-card px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                    >
                      public{{ item.src }}
                    </code>
                  </div>

                  <div class="text-[11px] text-ink-secondary">
                    Clic para abrir vista ampliada
                  </div>
                </div>
              }
            </div>

            <div class="flex flex-1 flex-col justify-between p-4">
              <div>
                <h5 class="text-sm font-semibold text-ink-primary group-hover:text-brand-violet transition-colors">
                  {{ item.title }}
                </h5>
                <p class="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {{ item.caption }}
                </p>
              </div>
            </div>
          </button>
        }
      </div>

      <!-- Lightbox Modal accesible -->
      @if (activeItem(); as current) {
        <div
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="current.title"
          (click)="closeLightbox()"
          (touchstart)="onTouchStart($event)"
          (touchend)="onTouchEnd($event)"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            (click)="$event.stopPropagation()"
            class="surface-card relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl"
          >
            <!-- Cabecera del lightbox -->
            <div class="flex items-center justify-between gap-3 border-b border-line bg-surface-secondary px-4 py-3 sm:px-6">
              <div class="min-w-0">
                <p class="font-mono text-[11px] text-brand-violet">
                  {{ current.moduleLabel }} · {{ activeIndex()! + 1 }} / {{ items().length }}
                </p>
                <h4 class="truncate text-sm font-semibold text-ink-primary sm:text-base">
                  {{ current.title }}
                </h4>
              </div>

              <button
                type="button"
                (click)="closeLightbox()"
                aria-label="Cerrar galería"
                class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-card text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary cursor-pointer"
              >
                <app-icon name="x" sizeClass="h-4 w-4" />
              </button>
            </div>

            <!-- Contenido ampliado -->
            <div class="relative flex aspect-[16/10] w-full items-center justify-center bg-surface-primary">
              @if (!current.isPlaceholder) {
                <img
                  [src]="current.src"
                  [alt]="current.alt"
                  class="max-h-full max-w-full object-contain"
                />
              } @else {
                <div class="flex h-full w-full flex-col items-center justify-center gap-3 bg-tech-grid p-6 text-center">
                  <div
                    class="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface-card text-brand-violet"
                  >
                    <app-icon name="image" sizeClass="h-7 w-7" />
                  </div>
                  <p class="max-w-md text-sm font-semibold text-ink-primary">
                    Captura real pendiente de incorporación
                  </p>
                  <p class="max-w-lg text-xs leading-relaxed text-ink-secondary">
                    {{ current.caption }}
                  </p>
                  <code
                    class="rounded-lg border border-line bg-surface-card px-3 py-1.5 font-mono text-xs text-ink-primary"
                  >
                    public{{ current.src }}
                  </code>
                </div>
              }

              @if (items().length > 1) {
                <button
                  type="button"
                  (click)="prev()"
                  aria-label="Imagen anterior"
                  class="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-card/90 text-ink-primary shadow-md transition-colors hover:border-line-strong cursor-pointer"
                >
                  <app-icon name="chevron-left" sizeClass="h-5 w-5" />
                </button>
                <button
                  type="button"
                  (click)="next()"
                  aria-label="Imagen siguiente"
                  class="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-card/90 text-ink-primary shadow-md transition-colors hover:border-line-strong cursor-pointer"
                >
                  <app-icon name="chevron-right" sizeClass="h-5 w-5" />
                </button>
              }
            </div>

            <!-- Pie del lightbox -->
            <div class="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-secondary px-4 py-3 text-xs text-ink-secondary sm:px-6">
              <span>{{ current.caption }}</span>
              <span class="hidden font-mono text-[11px] sm:inline">
                Usa ← → para navegar · Esc para cerrar
              </span>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ImageGalleryComponent {
  readonly items = input.required<ProjectGalleryItem[]>();
  readonly activeIndex = signal<number | null>(null);

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private touchStartX: number | null = null;

  readonly activeItem = computed(() => {
    const idx = this.activeIndex();
    const list = this.items();
    if (idx === null || idx < 0 || idx >= list.length) {
      return null;
    }
    return list[idx];
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.setBodyScrollLocked(false);
    });
  }

  openLightbox(index: number): void {
    this.activeIndex.set(index);
    this.setBodyScrollLocked(true);
  }

  closeLightbox(): void {
    this.activeIndex.set(null);
    this.setBodyScrollLocked(false);
  }

  prev(): void {
    const len = this.items().length;
    const idx = this.activeIndex();
    if (idx === null || len <= 1) {
      return;
    }
    this.activeIndex.set((idx - 1 + len) % len);
  }

  next(): void {
    const len = this.items().length;
    const idx = this.activeIndex();
    if (idx === null || len <= 1) {
      return;
    }
    this.activeIndex.set((idx + 1) % len);
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0]?.screenX ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null) {
      return;
    }
    const endX = event.changedTouches[0]?.screenX ?? this.touchStartX;
    const delta = endX - this.touchStartX;
    this.touchStartX = null;
    if (Math.abs(delta) < 45) {
      return;
    }
    if (delta > 0) {
      this.prev();
    } else {
      this.next();
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (this.activeIndex() === null) {
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    }
  }

  private setBodyScrollLocked(locked: boolean): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.document.body.style.overflow = locked ? 'hidden' : '';
  }
}
