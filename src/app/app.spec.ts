import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { EDUCATION_ITEMS, PERSONAL_PROFILE } from './core/data/portfolio.data';
import {
  PROJECTS,
  PROJECT_SLUGS,
  getAdjacentProjects,
  getProjectBySlug,
} from './core/data/projects.data';
import { AlertModalService } from './core/services/alert-modal.service';
import { ClipboardService } from './core/services/clipboard.service';
import { NavigationStateService } from './core/services/navigation-state.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app shell', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render navbar, main outlet container, alert modal host, and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-navbar')).toBeTruthy();
    expect(compiled.querySelector('main#contenido-principal')).toBeTruthy();
    expect(compiled.querySelector('app-alert-modal')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });
});

describe('Portfolio data and services', () => {
  it('should expose the three expected projects, education logos, profile image, and exact CV path', () => {
    expect(PROJECTS).toHaveLength(3);
    expect(PROJECT_SLUGS).toEqual([
      'eco-pizza',
      'notificaciones-stock',
      'sistema-documental',
    ]);
    for (const project of PROJECTS) {
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(project.coverAlt.length).toBeGreaterThan(0);
    }
    expect(EDUCATION_ITEMS.map((item) => item.logoSrc)).toEqual([
      '/images/education/logo-upn.webp',
      '/images/education/logo-egg-technology.svg',
    ]);
    expect(PERSONAL_PROFILE.cvPath).toBe('/documents/CV_Manuel_Risco.pdf');
    expect(PERSONAL_PROFILE.profileImage).toBe('/images/profile/fabrizzio_risco.webp');
    expect(PERSONAL_PROFILE.shortName.trim().length).toBeGreaterThan(0);
    expect(PERSONAL_PROFILE.roleTitle).toBe('Ingeniero de Sistemas');
  });

  it('should resolve adjacent projects correctly', () => {
    const firstAdjacent = getAdjacentProjects('eco-pizza');
    expect(firstAdjacent.previous).toBeNull();
    expect(firstAdjacent.next?.slug).toBe('notificaciones-stock');

    const lastAdjacent = getAdjacentProjects('sistema-documental');
    expect(lastAdjacent.previous?.slug).toBe('notificaciones-stock');
    expect(lastAdjacent.next).toBeNull();

    expect(getProjectBySlug('inexistente')).toBeUndefined();
  });

  it('should copy text via ClipboardService without opening AlertModalService', async () => {
    const modal = TestBed.inject(AlertModalService);
    const clipboard = TestBed.inject(ClipboardService);
    let copiedValue = '';

    Object.defineProperty(window.navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          copiedValue = text;
        },
      },
    });

    const result = await clipboard.copy('manuelfabrizzio.risco@gmail.com');
    expect(result).toBe(true);
    expect(copiedValue).toBe('manuelfabrizzio.risco@gmail.com');
    expect(modal.state()).toBeNull();
  });

  it('should start NavigationStateService without section highlight on initial page load', () => {
    const navState = TestBed.inject(NavigationStateService);
    expect(navState.highlightedSection()).toBeNull();
    expect(navState.consumePendingHighlight()).toBeNull();
  });
});
