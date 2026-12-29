import { DOCUMENT } from '@angular/common';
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
import { setBodyScrollLocked } from '../../../core/utils/scroll-lock.util';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-image-gallery',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-gallery.component.html',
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
      setBodyScrollLocked(this.document, this.platformId, false);
    });
  }

  openLightbox(index: number): void {
    this.activeIndex.set(index);
    setBodyScrollLocked(this.document, this.platformId, true);
  }

  closeLightbox(): void {
    this.activeIndex.set(null);
    setBodyScrollLocked(this.document, this.platformId, false);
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
}
