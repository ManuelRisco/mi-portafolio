import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-line bg-surface-secondary">
      <div class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div class="flex items-center gap-2.5">
            <span
              class="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-card font-mono text-xs font-semibold text-ink-primary"
            >
              {{ profile.initials }}
            </span>
            <div>
              <p class="text-sm font-semibold text-ink-primary">
                {{ profile.fullName }}
              </p>
              <p class="text-xs text-ink-secondary">
                {{ profile.roleTitle }} · {{ profile.location }}
              </p>
            </div>
          </div>
        </div>

        <nav aria-label="Navegación de pie de página" class="flex flex-wrap gap-x-5 gap-y-2">
          @for (item of navItems; track item.id) {
            <a
              [routerLink]="['/']"
              [fragment]="item.fragment"
              class="text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <p class="font-mono text-xs text-ink-secondary">
          Angular · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly profile = PERSONAL_PROFILE;
  readonly navItems = NAV_ITEMS;
}
