import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg [class]="sizeClass()" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      @switch (iconKey()) {
        @case ('java') {
          <path d="M9 17c-2.5.7-2.5 2 0 2.5 3.5.7 7 .4 9-.6" stroke="#EA580C" stroke-width="1.7" stroke-linecap="round" />
          <path d="M8.5 13.5c-1.5.5-1.5 1.5 0 1.8 2.8.6 6 .4 7.5-.4" stroke="#EA580C" stroke-width="1.7" stroke-linecap="round" />
          <path d="M12.5 3.5c1.5 1.8-2 3.2-.4 5.2" stroke="#3B82F6" stroke-width="1.7" stroke-linecap="round" />
          <path d="M15.2 5c1 1.4-1.5 2.4-.2 4" stroke="#3B82F6" stroke-width="1.7" stroke-linecap="round" />
          <path d="M17.5 11.5h1.5a1.5 1.5 0 0 1 0 3h-1.5" stroke="#EA580C" stroke-width="1.7" stroke-linecap="round" />
        }
        @case ('spring-boot') {
          <path d="M12 3 19.5 7.5v9L12 21l-7.5-4.5v-9L12 3Z" fill="#22C55E" fill-opacity="0.16" stroke="#22C55E" stroke-width="1.7" />
          <path d="M12 7.5v4.5" stroke="#22C55E" stroke-width="2" stroke-linecap="round" />
          <path d="M9.2 9.5a4 4 0 1 0 5.6 0" stroke="#22C55E" stroke-width="1.8" stroke-linecap="round" />
        }
        @case ('spring-security') {
          <path d="M12 3 19 6.5v5.5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6.5L12 3Z" fill="#16A34A" fill-opacity="0.16" stroke="#16A34A" stroke-width="1.7" />
          <path d="m9.5 12 1.8 1.8L15 10" stroke="#16A34A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('php') {
          <ellipse cx="12" cy="12" rx="9.5" ry="6.5" fill="#777BB4" fill-opacity="0.18" stroke="#777BB4" stroke-width="1.7" />
          <text x="12" y="14.2" text-anchor="middle" fill="#777BB4" font-size="6.8" font-weight="700" font-family="monospace">PHP</text>
        }
        @case ('python') {
          <path d="M12 3c-3 0-3 1.5-3 3v2h5v1H7c-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4h1.5v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.5 0 2.5-1 2.5-2.5V6c0-1.8-1.5-3-3.5-3H12Z" fill="#3B82F6" fill-opacity="0.22" stroke="#3B82F6" stroke-width="1.5" />
          <path d="M12 21c3 0 3-1.5 3-3v-2h-5v-1h7c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4h-1.5v2.2c0 1.6-1.2 2.8-3 2.8H8.5C7 12 6 13 6 14.5V18c0 1.8 1.5 3 3.5 3H12Z" fill="#F59E0B" fill-opacity="0.2" stroke="#F59E0B" stroke-width="1.5" />
        }
        @case ('angular') {
          <path d="m12 2.5 8.5 3-1.3 11.2L12 21.5l-7.2-4.8L3.5 5.5 12 2.5Z" fill="#EC4899" fill-opacity="0.16" stroke="#E11D48" stroke-width="1.7" stroke-linejoin="round" />
          <path d="m12 6.5-4 9.2h1.7l.8-2h3l.8 2H16L12 6.5Z" fill="#E11D48" />
        }
        @case ('react') {
          <circle cx="12" cy="12" r="2" fill="#06B6D4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#06B6D4" stroke-width="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#06B6D4" stroke-width="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#06B6D4" stroke-width="1.5" />
        }
        @case ('laravel') {
          <path d="m4 7 4-2.5L12 7v5l4-2.5L20 12v5l-4 2.5-4-2.5-4 2.5L4 17V7Z" fill="#EF4444" fill-opacity="0.15" stroke="#EF4444" stroke-width="1.5" stroke-linejoin="round" />
          <path d="m8 4.5 4 2.5M12 12l4 2.5M16 9.5V19.5" stroke="#EF4444" stroke-width="1.4" stroke-linejoin="round" />
        }
        @case ('angular-material') {
          <path d="m12 2.5 8.5 3-1.3 11.2L12 21.5l-7.2-4.8L3.5 5.5 12 2.5Z" fill="#8B5CF6" fill-opacity="0.18" stroke="#8B5CF6" stroke-width="1.7" stroke-linejoin="round" />
          <path d="M8.5 15.5V9l3.5 3.8L15.5 9v6.5" stroke="#8B5CF6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('typescript') {
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#3178C6" fill-opacity="0.18" stroke="#3178C6" stroke-width="1.7" />
          <text x="12" y="15.2" text-anchor="middle" fill="#3178C6" font-size="8.2" font-weight="700" font-family="sans-serif">TS</text>
        }
        @case ('javascript') {
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#EAB308" fill-opacity="0.2" stroke="#CA8A04" stroke-width="1.7" />
          <text x="12" y="15.2" text-anchor="middle" fill="#CA8A04" font-size="8.2" font-weight="700" font-family="sans-serif">JS</text>
        }
        @case ('tailwind') {
          <path d="M7.5 10.5c1-2.5 2.7-3.5 5-3 2 .4 2.8 1.8 4 2.3 1.2.5 2.2.2 3-.8-1 2.5-2.7 3.5-5 3-2-.4-2.8-1.8-4-2.3-1.2-.5-2.2-.2-3 .8Zm-3 5c1-2.5 2.7-3.5 5-3 2 .4 2.8 1.8 4 2.3 1.2.5 2.2.2 3-.8-1 2.5-2.7 3.5-5 3-2-.4-2.8-1.8-4-2.3-1.2-.5-2.2-.2-3 .8Z" fill="#06B6D4" fill-opacity="0.25" stroke="#06B6D4" stroke-width="1.5" stroke-linejoin="round" />
        }
        @case ('sql-server') {
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#EF4444" fill-opacity="0.16" stroke="#EF4444" stroke-width="1.6" />
          <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" stroke="#EF4444" stroke-width="1.6" />
          <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" stroke="#EF4444" stroke-width="1.6" />
        }
        @case ('mysql') {
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#0284C7" fill-opacity="0.16" stroke="#0284C7" stroke-width="1.6" />
          <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" stroke="#0284C7" stroke-width="1.6" />
          <path d="M8.5 13c1.5-1.8 3.5-1.8 5 0" stroke="#F59E0B" stroke-width="1.7" stroke-linecap="round" />
        }
        @case ('postgresql') {
          <path d="M12 4c-3.8 0-6.5 2.4-6.5 5.8 0 2.7 1.6 4.7 3.5 5.5V19l3-1.4 3 1.4v-3.7c1.9-.8 3.5-2.8 3.5-5.5C18.5 6.4 15.8 4 12 4Z" fill="#336791" fill-opacity="0.2" stroke="#3B82F6" stroke-width="1.6" stroke-linejoin="round" />
          <circle cx="9.8" cy="9.5" r="0.9" fill="#3B82F6" />
          <circle cx="14.2" cy="9.5" r="0.9" fill="#3B82F6" />
        }
        @case ('mariadb') {
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#0EA5E9" fill-opacity="0.16" stroke="#0EA5E9" stroke-width="1.6" />
          <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" stroke="#0EA5E9" stroke-width="1.6" />
          <path d="M8 14.2c2.5-1.6 5.5-1.6 8 0" stroke="#0EA5E9" stroke-width="1.7" stroke-linecap="round" />
        }
        @case ('pytorch') {
          <path d="M16.2 7.8A6 6 0 1 1 8 8.2l3.8-3.8" stroke="#EE4C2C" stroke-width="1.9" stroke-linecap="round" />
          <circle cx="14.8" cy="6.2" r="1.2" fill="#EE4C2C" />
        }
        @case ('opencv') {
          <circle cx="12" cy="7" r="3" stroke="#EF4444" stroke-width="1.8" />
          <circle cx="7.5" cy="15.5" r="3" stroke="#22C55E" stroke-width="1.8" />
          <circle cx="16.5" cy="15.5" r="3" stroke="#3B82F6" stroke-width="1.8" />
        }
        @case ('tesseract') {
          <rect x="4" y="4" width="16" height="16" rx="2.5" fill="#8B5CF6" fill-opacity="0.14" stroke="#8B5CF6" stroke-width="1.6" />
          <path d="M8 9h8M12 9v7" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round" />
        }
        @case ('apache-tika') {
          <path d="M7 4h7l4 4v12H7V4Z" fill="#3B82F6" fill-opacity="0.14" stroke="#3B82F6" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M10 11h4M12 11v5" stroke="#3B82F6" stroke-width="1.7" stroke-linecap="round" />
        }
        @case ('cuda') {
          <rect x="5" y="5" width="14" height="14" rx="2" fill="#76B900" fill-opacity="0.18" stroke="#76B900" stroke-width="1.7" />
          <rect x="9" y="9" width="6" height="6" rx="1" fill="#76B900" />
          <path d="M9 2.5v2.5M15 2.5v2.5M9 19v2.5M15 19v2.5M2.5 9h2.5M2.5 15h2.5M19 9h2.5M19 15h2.5" stroke="#76B900" stroke-width="1.5" stroke-linecap="round" />
        }
        @case ('docker') {
          <path d="M4 13.5h15c0 3.5-2.6 5.5-7 5.5s-8-2-8-5.5Z" fill="#2496ED" fill-opacity="0.18" stroke="#2496ED" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M6.5 10.5h2.5v2.5H6.5zm3.2 0h2.5v2.5H9.7zm3.2 0h2.5v2.5h-2.5zm-3.2-3h2.5V10H9.7z" stroke="#2496ED" stroke-width="1.3" />
        }
        @case ('gradle') {
          <circle cx="12" cy="12" r="8" fill="#02303A" fill-opacity="0.16" stroke="#10B981" stroke-width="1.7" />
          <path d="M15.5 9.5A4.2 4.2 0 1 0 16 13h-3.5" stroke="#10B981" stroke-width="1.8" stroke-linecap="round" />
        }
        @case ('maven') {
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="#C71A36" fill-opacity="0.15" stroke="#E11D48" stroke-width="1.6" />
          <path d="M7.5 15.5v-7L12 13l4.5-4.5v7" stroke="#E11D48" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('git') {
          <rect x="5" y="5" width="14" height="14" rx="3" transform="rotate(45 12 12)" fill="#F05032" fill-opacity="0.16" stroke="#F05032" stroke-width="1.6" />
          <circle cx="12" cy="9" r="1.4" fill="#F05032" />
          <circle cx="12" cy="15" r="1.4" fill="#F05032" />
          <circle cx="15" cy="12" r="1.4" fill="#F05032" />
          <path d="M12 10.4v3.2M12.9 9.9l1.4 1.4" stroke="#F05032" stroke-width="1.4" />
        }
        @case ('github-actions') {
          <circle cx="12" cy="12" r="8.5" fill="#3B82F6" fill-opacity="0.15" stroke="#3B82F6" stroke-width="1.6" />
          <polygon points="10.2 8.5 16 12 10.2 15.5 10.2 8.5" fill="#3B82F6" />
        }
        @case ('jacoco') {
          <circle cx="12" cy="12" r="8.5" fill="#10B981" fill-opacity="0.15" stroke="#10B981" stroke-width="1.6" />
          <path d="M8.5 15.5c1.2-3.5 3.5-5.5 7-6.5" stroke="#10B981" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="15.5" cy="9" r="1.3" fill="#10B981" />
        }
        @case ('postman') {
          <circle cx="12" cy="12" r="8.5" fill="#FF6C37" fill-opacity="0.18" stroke="#FF6C37" stroke-width="1.7" />
          <path d="m9 15 6-6m0 0h-3.5m3.5 0v3.5" stroke="#FF6C37" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('junit') {
          <circle cx="12" cy="12" r="8.5" fill="#25A162" fill-opacity="0.16" stroke="#25A162" stroke-width="1.7" />
          <path d="m8.5 12.2 2.3 2.3 4.7-4.8" stroke="#25A162" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('vitest') {
          <path d="m5 6 7 13 7-13-7 2.8L5 6Z" fill="#729B1B" fill-opacity="0.2" stroke="#84CC16" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M12.5 5 10 11h3l-1.5 4.5" stroke="#FACC15" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('jmeter') {
          <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" stroke="#D22128" stroke-width="1.8" stroke-linecap="round" />
          <path d="m12 12 5-5" stroke="#D22128" stroke-width="1.9" stroke-linecap="round" />
          <circle cx="12" cy="12" r="1.8" fill="#D22128" />
        }
        @case ('nginx') {
          <path d="M12 3 19.5 7.5v9L12 21l-7.5-4.5v-9L12 3Z" fill="#009639" fill-opacity="0.18" stroke="#009639" stroke-width="1.7" />
          <path d="M9 15.5v-7l6 7v-7" stroke="#009639" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('apache') {
          <path d="M17.5 4.5c-4.5 1-8.5 5.5-10.5 14.5 3.8-2.2 6.8-4.5 8.5-7.8-1 .2-2.2.2-3.2-.2 2.4-1.2 4.3-3.5 5.2-6.5Z" fill="#D22128" fill-opacity="0.18" stroke="#D22128" stroke-width="1.6" stroke-linejoin="round" />
        }
        @case ('pdfbox') {
          <path d="M6 3.5h8l4 4v13H6v-17Z" fill="#EF4444" fill-opacity="0.14" stroke="#EF4444" stroke-width="1.6" stroke-linejoin="round" />
          <text x="12" y="15.8" text-anchor="middle" fill="#EF4444" font-size="5.5" font-weight="700" font-family="monospace">PDF</text>
        }
        @case ('testcontainers') {
          <rect x="4" y="6" width="16" height="12" rx="2" fill="#8B5CF6" fill-opacity="0.16" stroke="#8B5CF6" stroke-width="1.6" />
          <path d="M9.3 6v12M14.7 6v12" stroke="#8B5CF6" stroke-width="1.4" />
        }
        @case ('sonarqube') {
          <circle cx="12" cy="12" r="8.5" fill="#4E9BCD" fill-opacity="0.16" stroke="#4E9BCD" stroke-width="1.6" />
          <path d="M8 14.5c2-3 5-5 8.5-5.5M9 16.5c1.5-2 3.8-3.3 6.5-3.7" stroke="#4E9BCD" stroke-width="1.6" stroke-linecap="round" />
        }
        @case ('phpmailer') {
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="#3B82F6" fill-opacity="0.15" stroke="#3B82F6" stroke-width="1.6" />
          <path d="m4.5 7 7.5 5.5L19.5 7" stroke="#3B82F6" stroke-width="1.6" stroke-linecap="round" />
        }
        @case ('phpspreadsheet') {
          <rect x="4" y="4" width="16" height="16" rx="2" fill="#16A34A" fill-opacity="0.15" stroke="#16A34A" stroke-width="1.6" />
          <path d="M4 9.5h16M4 14.5h16M10 4v16" stroke="#16A34A" stroke-width="1.3" />
        }
        @default {
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.7" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        }
      }
    </svg>
  `,
})
export class TechIconComponent {
  readonly iconKey = input.required<string>();
  readonly sizeClass = input<string>('h-4 w-4');
}
