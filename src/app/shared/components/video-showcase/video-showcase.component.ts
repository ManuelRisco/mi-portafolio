import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectVideoItem } from '../../../core/models/project.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-video-showcase',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-showcase.component.html',
})
export class VideoShowcaseComponent {
  readonly videos = input.required<ProjectVideoItem[]>();
}
