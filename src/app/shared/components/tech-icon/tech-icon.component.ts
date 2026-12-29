import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'sizeClass() + " inline-flex shrink-0 items-center justify-center"',
  },
  template: `
    <svg
      class="block h-full w-full"
      viewBox="0 0 24 24"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
    >
      @switch (iconKey()) {
        @case ('java') {
          <path d="M8.5 18c-3 .8-3 2.3 0 2.9 4 .8 8 .4 10.5-.7" stroke="#E76F00" stroke-width="1.9" stroke-linecap="round" />
          <path d="M8 14c-1.8.6-1.8 1.8 0 2.2 3.2.7 7 .4 8.8-.5" stroke="#E76F00" stroke-width="1.9" stroke-linecap="round" />
          <path d="M12.5 2.5c1.8 2.1-2.3 3.7-.5 6" stroke="#5382A1" stroke-width="1.9" stroke-linecap="round" />
          <path d="M15.8 4.2c1.2 1.6-1.7 2.8-.2 4.6" stroke="#5382A1" stroke-width="1.9" stroke-linecap="round" />
          <path d="M18 11.5h2a1.8 1.8 0 0 1 0 3.6h-2" stroke="#E76F00" stroke-width="1.9" stroke-linecap="round" />
        }
        @case ('spring-boot') {
          <path d="M12 1.5 21 6.8v10.4L12 22.5l-9-5.3V6.8L12 1.5Z" fill="#6DB33F" fill-opacity="0.2" stroke="#6DB33F" stroke-width="1.8" />
          <path d="M12 6.8v5.2" stroke="#6DB33F" stroke-width="2.2" stroke-linecap="round" />
          <path d="M8.7 9.2a4.8 4.8 0 1 0 6.6 0" stroke="#6DB33F" stroke-width="2" stroke-linecap="round" />
        }
        @case ('spring-security') {
          <path d="M12 1.8 20.5 6v6.2c0 5-3.6 8.8-8.5 10.2C7.1 21 3.5 17.2 3.5 12.2V6L12 1.8Z" fill="#6DB33F" fill-opacity="0.2" stroke="#6DB33F" stroke-width="1.8" />
          <path d="m9 12 2.2 2.2L15.8 9.6" stroke="#6DB33F" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('php') {
          <ellipse cx="12" cy="12" rx="10.5" ry="7.2" fill="#777BB4" fill-opacity="0.2" stroke="#777BB4" stroke-width="1.8" />
          <text x="12" y="14.5" text-anchor="middle" fill="#777BB4" font-size="7.6" font-weight="700" font-family="monospace">PHP</text>
        }
        @case ('python') {
          <path d="M12 2c-3.4 0-3.4 1.7-3.4 3.4v2.3h5.6v1.1H6.4C4.2 8.8 2.5 10.5 2.5 13.3s1.7 4.5 3.9 4.5h1.7v-2.5c0-1.8 1.4-3.1 3.4-3.1h4.5c1.7 0 2.8-1.1 2.8-2.8V5.4C18.8 3.4 17.1 2 14.9 2H12Z" fill="#3776AB" fill-opacity="0.25" stroke="#3776AB" stroke-width="1.6" />
          <path d="M12 22c3.4 0 3.4-1.7 3.4-3.4v-2.3H9.8v-1.1h7.8c2.2 0 3.9-1.7 3.9-4.5s-1.7-4.5-3.9-4.5h-1.7v2.5c0 1.8-1.4 3.1-3.4 3.1H8c-1.7 0-2.8 1.1-2.8 2.8v4c0 2 1.7 3.4 3.9 3.4H12Z" fill="#FFD43B" fill-opacity="0.28" stroke="#FFD43B" stroke-width="1.6" />
        }
        @case ('angular') {
          <path d="m12 1.5 9.8 3.4-1.5 12.8L12 22.8l-8.3-5.1L2.2 4.9 12 1.5Z" fill="#DD0031" fill-opacity="0.18" stroke="#DD0031" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M12 1.5v21.3l8.3-5.1 1.5-12.8L12 1.5Z" fill="#C3002F" fill-opacity="0.16" />
          <path d="m12 6-4.7 10.6h2l.9-2.2h3.6l.9 2.2h2L12 6Zm0 3.7 1.3 3.1h-2.6L12 9.7Z" fill="#DD0031" />
        }
        @case ('react') {
          <g class="text-[#087EA4] dark:text-[#61DAFB]">
            <circle cx="12" cy="12" r="2.3" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="10.2" ry="4.1" stroke="currentColor" stroke-width="1.6" />
            <ellipse cx="12" cy="12" rx="10.2" ry="4.1" transform="rotate(60 12 12)" stroke="currentColor" stroke-width="1.6" />
            <ellipse cx="12" cy="12" rx="10.2" ry="4.1" transform="rotate(120 12 12)" stroke="currentColor" stroke-width="1.6" />
          </g>
        }
        @case ('laravel') {
          <path d="m3 6.2 4.5-2.8L12 6.2v5.8l4.5-2.8L21 12v5.8l-4.5 2.8-4.5-2.8-4.5 2.8L3 17.8V6.2Z" fill="#FF2D20" fill-opacity="0.18" stroke="#FF2D20" stroke-width="1.6" stroke-linejoin="round" />
          <path d="m7.5 3.4 4.5 2.8M12 12l4.5 2.8M16.5 9.2v11.4" stroke="#FF2D20" stroke-width="1.5" stroke-linejoin="round" />
        }
        @case ('angular-material') {
          <path d="m12 1.5 9.8 3.4-1.5 12.8L12 22.8l-8.3-5.1L2.2 4.9 12 1.5Z" fill="#8B5CF6" fill-opacity="0.18" stroke="#8B5CF6" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M8 16V8.5l4 4.3 4-4.3V16" stroke="#8B5CF6" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('typescript') {
          <rect x="0" y="0" width="24" height="24" rx="3" fill="#3178C6" />
          <text x="13" y="18.2" text-anchor="middle" fill="#FFFFFF" font-size="11.2" font-weight="800" font-family="sans-serif">TS</text>
        }
        @case ('javascript') {
          <rect x="0" y="0" width="24" height="24" rx="3" fill="#F7DF1E" />
          <text x="13.6" y="18.2" text-anchor="middle" fill="#323330" font-size="11.2" font-weight="800" font-family="sans-serif">JS</text>
        }
        @case ('tailwind') {
          <path d="M7 10.2c1.1-2.8 3-3.9 5.6-3.4 2.2.4 3.1 2 4.5 2.6 1.3.6 2.5.2 3.4-.9-1.1 2.8-3 3.9-5.6 3.4-2.2-.4-3.1-2-4.5-2.6-1.3-.6-2.5-.2-3.4.9Zm-3.5 5.6c1.1-2.8 3-3.9 5.6-3.4 2.2.4 3.1 2 4.5 2.6 1.3.6 2.5.2 3.4-.9-1.1 2.8-3 3.9-5.6 3.4-2.2-.4-3.1-2-4.5-2.6-1.3-.6-2.5-.2-3.4.9Z" fill="#06B6D4" fill-opacity="0.28" stroke="#06B6D4" stroke-width="1.6" stroke-linejoin="round" />
        }
        @case ('sql-server') {
          <ellipse cx="12" cy="5.2" rx="8.6" ry="3.2" fill="#CC2927" fill-opacity="0.22" stroke="#CC2927" stroke-width="1.8" />
          <path d="M3.4 5.2v13.6c0 1.8 3.9 3.2 8.6 3.2s8.6-1.4 8.6-3.2V5.2" stroke="#CC2927" stroke-width="1.8" />
          <path d="M3.4 12c0 1.8 3.9 3.2 8.6 3.2s8.6-1.4 8.6-3.2" stroke="#CC2927" stroke-width="1.8" />
        }
        @case ('mysql') {
          <ellipse cx="12" cy="5.2" rx="8.6" ry="3.2" fill="#4479A1" fill-opacity="0.22" stroke="#4479A1" stroke-width="1.8" />
          <path d="M3.4 5.2v13.6c0 1.8 3.9 3.2 8.6 3.2s8.6-1.4 8.6-3.2V5.2" stroke="#4479A1" stroke-width="1.8" />
          <path d="M8 13.5c1.8-2 4.2-2 6 0" stroke="#F29111" stroke-width="2" stroke-linecap="round" />
        }
        @case ('postgresql') {
          <g class="text-[#336791] dark:text-[#699ECA]">
            <path d="M12 2.5c-4.5 0-7.7 2.8-7.7 6.8 0 3.2 1.9 5.5 4.2 6.5v4.5l3.5-1.7 3.5 1.7v-4.5c2.3-1 4.2-3.3 4.2-6.5 0-4-3.2-6.8-7.7-6.8Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
            <circle cx="9.4" cy="9.2" r="1.1" fill="currentColor" />
            <circle cx="14.6" cy="9.2" r="1.1" fill="currentColor" />
          </g>
        }
        @case ('mariadb') {
          <g class="text-[#003545] dark:text-[#4A90A4]">
            <ellipse cx="12" cy="5.2" rx="8.6" ry="3.2" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" />
            <path d="M3.4 5.2v13.6c0 1.8 3.9 3.2 8.6 3.2s8.6-1.4 8.6-3.2V5.2" stroke="currentColor" stroke-width="1.8" />
            <path d="M7.5 14.5c2.8-1.8 6.2-1.8 9 0" stroke="#C0765A" stroke-width="2" stroke-linecap="round" />
          </g>
        }
        @case ('pytorch') {
          <path d="M17.2 7.2A7.2 7.2 0 1 1 7.3 7.6l4.4-4.4" stroke="#EE4C2C" stroke-width="2.1" stroke-linecap="round" />
          <circle cx="15.6" cy="5.4" r="1.4" fill="#EE4C2C" />
        }
        @case ('opencv') {
          <circle cx="12" cy="6.2" r="3.6" stroke="#EF4444" stroke-width="2" />
          <circle cx="6.6" cy="16.2" r="3.6" stroke="#22C55E" stroke-width="2" />
          <circle cx="17.4" cy="16.2" r="3.6" stroke="#3B82F6" stroke-width="2" />
        }
        @case ('tesseract') {
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#4285F4" fill-opacity="0.18" stroke="#4285F4" stroke-width="1.8" />
          <path d="M7.2 8.2h9.6M12 8.2v8.6" stroke="#1A73E8" stroke-width="2.2" stroke-linecap="round" />
        }
        @case ('apache-tika') {
          <path d="M6 2.5h8.2L19 7.3v14.2H6V2.5Z" fill="#3B82F6" fill-opacity="0.16" stroke="#3B82F6" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M9.6 11h4.8M12 11v6" stroke="#3B82F6" stroke-width="1.9" stroke-linecap="round" />
        }
        @case ('cuda') {
          <rect x="4" y="4" width="16" height="16" rx="2.5" fill="#76B900" fill-opacity="0.2" stroke="#76B900" stroke-width="1.8" />
          <rect x="8.5" y="8.5" width="7" height="7" rx="1.2" fill="#76B900" />
          <path d="M8.5 1.5V4M15.5 1.5V4M8.5 20v2.5M15.5 20v2.5M1.5 8.5H4M1.5 15.5H4M20 8.5h2.5M20 15.5h2.5" stroke="#76B900" stroke-width="1.7" stroke-linecap="round" />
        }
        @case ('docker') {
          <path d="M2.2 13.8h18.4c0 4.2-3.2 6.6-8.6 6.6s-9.8-2.4-9.8-6.6Z" fill="#2496ED" fill-opacity="0.22" stroke="#2496ED" stroke-width="1.7" stroke-linejoin="round" />
          <path d="M5.4 10.2h3v3h-3zm3.8 0h3v3h-3zm3.8 0h3v3h-3zm-3.8-3.6h3v3h-3z" stroke="#2496ED" stroke-width="1.4" />
        }
        @case ('gradle') {
          <circle cx="12" cy="12" r="9.5" fill="#02303A" fill-opacity="0.18" stroke="#10B981" stroke-width="1.8" />
          <path d="M16.2 9A5 5 0 1 0 16.8 13.2h-4.2" stroke="#10B981" stroke-width="2" stroke-linecap="round" />
        }
        @case ('maven') {
          <rect x="2" y="3.5" width="20" height="17" rx="3" fill="#C71A36" fill-opacity="0.16" stroke="#E11D48" stroke-width="1.8" />
          <path d="M6.8 16.2V7.8L12 13.4l5.2-5.6v8.4" stroke="#E11D48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('git') {
          <rect x="4" y="4" width="16" height="16" rx="3.2" transform="rotate(45 12 12)" fill="#F05032" fill-opacity="0.2" stroke="#F05032" stroke-width="1.7" />
          <circle cx="12" cy="8.4" r="1.6" fill="#F05032" />
          <circle cx="12" cy="15.6" r="1.6" fill="#F05032" />
          <circle cx="15.6" cy="12" r="1.6" fill="#F05032" />
          <path d="M12 10v4M13.1 9.5l1.6 1.6" stroke="#F05032" stroke-width="1.6" />
        }
        @case ('github-actions') {
          <circle cx="12" cy="12" r="9.8" fill="#2088FF" fill-opacity="0.2" stroke="#2088FF" stroke-width="1.8" />
          <polygon points="9.8 7.8 17 12 9.8 16.2 9.8 7.8" fill="#2088FF" />
        }
        @case ('jacoco') {
          <circle cx="12" cy="12" r="9.8" fill="#2E9E47" fill-opacity="0.18" stroke="#C81D25" stroke-width="1.8" />
          <path d="M7.8 16.2c1.4-4.1 4.1-6.5 8.2-7.6" stroke="#2E9E47" stroke-width="2" stroke-linecap="round" />
          <circle cx="16.2" cy="8.4" r="1.5" fill="#2E9E47" />
        }
        @case ('postman') {
          <circle cx="12" cy="12" r="9.8" fill="#FF6C37" fill-opacity="0.22" stroke="#FF6C37" stroke-width="1.8" />
          <path d="m8.4 15.6 7.2-7.2m0 0h-4.2m4.2 0v4.2" stroke="#FF6C37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('junit') {
          <circle cx="12" cy="12" r="9.8" fill="#25A162" fill-opacity="0.18" stroke="#25A162" stroke-width="1.8" />
          <path d="m7.8 12.2 2.8 2.8 5.6-5.8" stroke="#DC524A" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('vitest') {
          <path d="m3.5 4.8 8.5 15.6 8.5-15.6-8.5 3.4L3.5 4.8Z" fill="#6E9F18" fill-opacity="0.22" stroke="#6E9F18" stroke-width="1.7" stroke-linejoin="round" />
          <path d="M12.6 4 9.6 11h3.6l-1.8 5.4" stroke="#FCC72B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('jmeter') {
          <path d="M12 2.2A9.8 9.8 0 1 0 21.8 12" stroke="#D22128" stroke-width="2" stroke-linecap="round" />
          <path d="m12 12 5.8-5.8" stroke="#D22128" stroke-width="2.1" stroke-linecap="round" />
          <circle cx="12" cy="12" r="2.1" fill="#D22128" />
        }
        @case ('nginx') {
          <path d="M12 1.5 21 6.8v10.4L12 22.5l-9-5.3V6.8L12 1.5Z" fill="#009639" fill-opacity="0.2" stroke="#009639" stroke-width="1.8" />
          <path d="M8.4 16.2V7.8l7.2 8.4V7.8" stroke="#009639" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        }
        @case ('apache') {
          <path d="M18.6 3.5c-5.4 1.2-10.2 6.6-12.6 17.4 4.5-2.6 8.2-5.4 10.2-9.4-1.2.2-2.6.2-3.8-.2 2.8-1.4 5.1-4.2 6.2-7.8Z" fill="#D22128" fill-opacity="0.2" stroke="#D22128" stroke-width="1.7" stroke-linejoin="round" />
        }
        @case ('pdfbox') {
          <path d="M5 2h9.6L19.4 6.8V22H5V2Z" fill="#EF4444" fill-opacity="0.16" stroke="#EF4444" stroke-width="1.8" stroke-linejoin="round" />
          <text x="12.2" y="16.4" text-anchor="middle" fill="#EF4444" font-size="6.4" font-weight="700" font-family="monospace">PDF</text>
        }
        @case ('testcontainers') {
          <rect x="2" y="4.5" width="20" height="15" rx="2.5" fill="#5F3DC4" fill-opacity="0.2" stroke="#5F3DC4" stroke-width="1.8" />
          <path d="M8.6 4.5v15M15.4 4.5v15" stroke="#15AABF" stroke-width="1.7" />
        }
        @case ('sonarqube') {
          <circle cx="12" cy="12" r="9.8" fill="#4E9BCD" fill-opacity="0.2" stroke="#4E9BCD" stroke-width="1.8" />
          <path d="M7.2 15c2.4-3.6 6-6 10.2-6.6M8.4 17.4c1.8-2.4 4.5-4 7.8-4.4" stroke="#4E9BCD" stroke-width="1.8" stroke-linecap="round" />
        }
        @case ('phpmailer') {
          <rect x="2" y="4.5" width="20" height="15" rx="2.5" fill="#3B82F6" fill-opacity="0.18" stroke="#3B82F6" stroke-width="1.8" />
          <path d="m3.2 6.2 8.8 6.4 8.8-6.4" stroke="#3B82F6" stroke-width="1.8" stroke-linecap="round" />
        }
        @case ('phpspreadsheet') {
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#16A34A" fill-opacity="0.18" stroke="#16A34A" stroke-width="1.8" />
          <path d="M2.5 8.8h19M2.5 15.2h19M9.5 2.5v19" stroke="#16A34A" stroke-width="1.5" />
        }
        @case ('gmail') {
          <rect x="0" y="0" width="24" height="24" fill="#FFFFFF" />
          <path d="M2 7.2V18a1.4 1.4 0 0 0 1.4 1.4h2.8v-8.8L2 7.4V7.2Z" fill="#4285F4" />
          <path d="M22 7.2V18a1.4 1.4 0 0 1-1.4 1.4h-2.8v-8.8L22 7.4V7.2Z" fill="#34A853" />
          <path d="M17.8 4.8v5.8L22 7.4V5.6a1.8 1.8 0 0 0-2.85-1.46l-1.35.66Z" fill="#FBBC05" />
          <path d="M6.2 10.6V4.8L12 9.2l5.8-4.4v5.8L12 15l-5.8-4.4Z" fill="#EA4335" />
          <path d="M2 5.6v1.8l4.2 3.2V4.8L4.85 4.14A1.8 1.8 0 0 0 2 5.6Z" fill="#C5221F" />
        }
        @case ('linkedin') {
          <rect x="0" y="0" width="24" height="24" fill="#0A66C2" />
          <circle cx="6.8" cy="6.8" r="1.55" fill="#FFFFFF" />
          <rect x="5.4" y="9.8" width="2.8" height="9.2" rx="0.4" fill="#FFFFFF" />
          <path d="M10.8 9.8h2.6v1.3c.55-.88 1.52-1.52 2.86-1.52 2.45 0 3.74 1.54 3.74 4.34V19h-2.76v-4.5c0-1.35-.48-2.25-1.72-2.25-1.15 0-1.96.86-1.96 2.25V19H10.8V9.8Z" fill="#FFFFFF" />
        }
        @case ('github') {
          <rect x="0" y="0" width="24" height="24" fill="#181717" />
          <path
            transform="translate(2.4 2.4) scale(0.8)"
            fill="#FFFFFF"
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.86 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.34 9.34 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        }
        @case ('whatsapp') {
          <rect x="0" y="0" width="24" height="24" fill="#25D366" />
          <path
            d="M12 4.2a7.8 7.8 0 0 0-6.72 11.74L4.35 19.6l3.82-.98A7.8 7.8 0 1 0 12 4.2Z"
            stroke="#FFFFFF"
            stroke-width="1.65"
            stroke-linejoin="round"
          />
          <path
            fill="#FFFFFF"
            d="M15.8 14.08c-.17-.09-.99-.49-1.14-.55-.15-.05-.26-.08-.38.09-.11.16-.43.54-.53.65-.1.11-.19.12-.36.04a4.6 4.6 0 0 1-2.32-2.02c-.17-.3.17-.28.49-.92.06-.11.03-.21-.01-.29-.04-.09-.38-.91-.52-1.25-.14-.33-.28-.28-.38-.29h-.32c-.11 0-.29.04-.44.2-.15.17-.58.57-.58 1.39s.6 1.61.68 1.72c.08.11 1.17 1.79 2.84 2.51.4.17.71.27.95.35.4.13.76.11 1.05.07.32-.05.99-.4 1.13-.8.14-.39.14-.72.1-.8-.04-.07-.15-.11-.31-.2Z"
          />
        }
        @case ('upn') {
          <rect x="0" y="0" width="24" height="24" fill="#FDBA12" />
          <path d="M0 0h24v6.2L12 8.8 0 6.2V0Z" fill="#111827" />
          <polygon points="12,1.5 13.9,3.4 12,5.3 10.1,3.4" fill="#FDBA12" />
          <rect x="0" y="21.4" width="24" height="2.6" fill="#111827" />
          <text
            x="12"
            y="18.1"
            text-anchor="middle"
            fill="#111827"
            font-size="8.6"
            font-weight="900"
            font-family="sans-serif"
            letter-spacing="0.4"
          >
            UPN
          </text>
        }
        @case ('egg') {
          <rect x="0" y="0" width="24" height="24" fill="#18181B" />
          <path
            d="M12 3C8.5 3 5.7 8.4 5.7 13.6C5.7 17.9 8.4 21 12 21C15.6 21 18.3 17.9 18.3 13.6C18.3 8.4 15.5 3 12 3Z"
            fill="#FFD600"
          />
          <path
            d="M9.3 10.3C9.3 8.3 10.4 6.7 11.6 6.1"
            stroke="#FFFFFF"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        }
        @default {
          <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        }
      }
    </svg>
  `,
})
export class TechIconComponent {
  readonly iconKey = input.required<string>();
  readonly sizeClass = input<string>('h-4 w-4');
}
