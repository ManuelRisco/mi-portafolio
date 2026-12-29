import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { CONTACT_CONFIG } from '../../core/data/portfolio.data';
import { ContactChannel } from '../../core/models/portfolio.model';
import { ClipboardService } from '../../core/services/clipboard.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';

@Component({
  selector: 'app-contact',
  imports: [SectionTitleComponent, IconComponent, TechIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  readonly contactConfig = CONTACT_CONFIG;
  private readonly clipboard = inject(ClipboardService);
  private readonly destroyRef = inject(DestroyRef);

  private copyResetTimer: number | null = null;
  readonly copied = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyResetTimer !== null) {
        window.clearTimeout(this.copyResetTimer);
      }
    });
  }

  async copyEmail(channel: ContactChannel): Promise<void> {
    if (this.copied()) {
      return;
    }

    const ok = await this.clipboard.copy(channel.displayValue);
    if (ok) {
      this.copied.set(true);
      if (typeof window !== 'undefined') {
        if (this.copyResetTimer !== null) {
          window.clearTimeout(this.copyResetTimer);
        }
        this.copyResetTimer = window.setTimeout(() => {
          this.copied.set(false);
          this.copyResetTimer = null;
        }, 2500);
      }
    }
  }
}
