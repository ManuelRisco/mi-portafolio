import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-back-to-top',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isVisible()) {
      <button
        type="button"
        (click)="scrollToTop()"
        aria-label="Volver arriba"
        title="Volver arriba"
        class="fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-card text-ink-primary shadow-md transition-all hover:border-brand-violet hover:text-brand-violet cursor-pointer"
      >
        <app-icon name="arrow-up" sizeClass="h-4 w-4" />
      </button>
    }
  `,
})
export class BackToTopComponent {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  readonly isVisible = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const scrollY = this.document.defaultView?.scrollY ?? 0;
    this.isVisible.set(scrollY > 420);
  }

  scrollToTop(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
