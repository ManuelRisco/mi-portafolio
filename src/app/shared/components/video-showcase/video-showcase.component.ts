import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectVideoItem } from '../../../core/models/project.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-video-showcase',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-1 gap-6">
      @for (video of videos(); track video.id) {
        <article class="surface-card overflow-hidden rounded-2xl">
          <div class="aspect-video w-full border-b border-line bg-surface-secondary">
            @if (!video.isPlaceholder) {
              <video
                controls
                preload="metadata"
                [poster]="video.poster ?? ''"
                [attr.aria-label]="video.alt"
                class="h-full w-full bg-black object-contain"
              >
                <source [src]="video.src" type="video/mp4" />
                Tu navegador no soporta la reproducción de video HTML5.
              </video>
            } @else {
              <div
                role="img"
                [attr.aria-label]="video.alt"
                class="flex h-full w-full flex-col items-center justify-center gap-3 bg-tech-grid p-6 text-center"
              >
                <div
                  class="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface-card text-brand-violet shadow-sm"
                >
                  <app-icon name="play" sizeClass="h-7 w-7 translate-x-0.5" />
                </div>

                @if (video.durationLabel) {
                  <span
                    class="rounded-full border border-line bg-surface-card px-3 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {{ video.durationLabel }}
                  </span>
                }

                <p class="max-w-lg text-base font-semibold text-ink-primary">
                  Espacio preparado para video demostrativo
                </p>
                <p class="max-w-xl text-sm leading-relaxed text-ink-secondary">
                  {{ video.description }}
                </p>
                <code
                  class="rounded-lg border border-line bg-surface-card px-3 py-1.5 font-mono text-xs text-ink-primary"
                >
                  public{{ video.src }}
                </code>
              </div>
            }
          </div>

          <div class="flex flex-col gap-1 p-5 sm:px-6">
            <div class="flex items-center gap-2 text-brand-violet">
              <app-icon name="video" sizeClass="h-4 w-4" />
              <span class="font-mono text-xs uppercase tracking-wider">Demostración audiovisual</span>
            </div>
            <h3 class="mt-1 text-base font-semibold text-ink-primary sm:text-lg">
              {{ video.title }}
            </h3>
            @if (!video.isPlaceholder) {
              <p class="mt-1 text-sm leading-relaxed text-ink-secondary">
                {{ video.description }}
              </p>
            }
          </div>
        </article>
      }
    </div>
  `,
})
export class VideoShowcaseComponent {
  readonly videos = input.required<ProjectVideoItem[]>();
}
