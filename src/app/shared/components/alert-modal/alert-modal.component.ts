import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { AlertModalService } from '../../../core/services/alert-modal.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-alert-modal',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './alert-modal.component.html',
})
export class AlertModalComponent {
  readonly modalService = inject(AlertModalService);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.modalService.state()) {
      this.modalService.close();
    }
  }
}
