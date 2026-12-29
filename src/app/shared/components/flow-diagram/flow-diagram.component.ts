import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FlowDiagramSpec } from '../../../core/models/project.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-flow-diagram',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './flow-diagram.component.html',
})
export class FlowDiagramComponent {
  readonly flow = input.required<FlowDiagramSpec>();
}
