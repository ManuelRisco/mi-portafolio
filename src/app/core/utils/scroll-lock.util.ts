import { isPlatformBrowser } from '@angular/common';

export function setBodyScrollLocked(
  document: Document,
  platformId: object,
  locked: boolean,
): void {
  if (!isPlatformBrowser(platformId)) {
    return;
  }
  document.body.style.overflow = locked ? 'hidden' : '';
}
