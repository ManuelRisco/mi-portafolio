import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { CvDownloadService } from '../../core/services/cv-download.service';
import { NavigationStateService } from '../../core/services/navigation-state.service';
import { setBodyScrollLocked } from '../../core/utils/scroll-lock.util';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { ThemeSelectorComponent } from '../../shared/components/theme-selector/theme-selector.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, IconComponent, ThemeSelectorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  readonly navItems = NAV_ITEMS;
  readonly profile = PERSONAL_PROFILE;
  readonly navState = inject(NavigationStateService);
  readonly cvDownload = inject(CvDownloadService);

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly sidebarOpen = signal(false);
  readonly isScrolled = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        this.updateScrollState();
      });
    }
    this.destroyRef.onDestroy(() =>
      setBodyScrollLocked(this.document, this.platformId, false),
    );
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.updateScrollState();
  }

  openSidebar(): void {
    this.sidebarOpen.set(true);
    setBodyScrollLocked(this.document, this.platformId, true);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
    setBodyScrollLocked(this.document, this.platformId, false);
  }

  navigateTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.navState.navigateToSection(sectionId);
  }

  navigateFromSidebar(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeSidebar();
    this.navState.navigateToSection(sectionId);
  }

  downloadCvFromSidebar(): void {
    this.closeSidebar();
    void this.cvDownload.downloadCv();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.sidebarOpen()) {
      this.closeSidebar();
    }
  }

  private updateScrollState(): void {
    const scrollY = this.document.defaultView?.scrollY ?? 0;
    this.isScrolled.set(scrollY > 12);
  }
}
