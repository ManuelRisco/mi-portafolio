import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-line bg-surface-secondary">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p class="text-sm text-ink-secondary">
          © {{ currentYear }} {{ profile.fullName }}. Todos los derechos reservados.
        </p>
        <p class="text-sm text-ink-secondary">
          {{ profile.location }}
        </p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly profile = PERSONAL_PROFILE;
  readonly currentYear = new Date().getFullYear();
}
