import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import {
  PROJECTS,
  PROJECT_SLUGS,
  getAdjacentProjects,
  getProjectBySlug,
} from './core/data/projects.data';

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

  it('should render navbar, main outlet container, and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-navbar')).toBeTruthy();
    expect(compiled.querySelector('main#contenido-principal')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });
});

describe('Projects data integrity', () => {
  it('should expose the four expected projects in exact presentation order', () => {
    expect(PROJECTS).toHaveLength(4);
    expect(PROJECT_SLUGS).toEqual([
      'eco-pizza',
      'notificaciones-stock',
      'reconocimiento-emociones',
      'sistema-documental',
    ]);
  });

  it('should resolve each project by slug and compute adjacent navigation links', () => {
    const first = getProjectBySlug('eco-pizza');
    expect(first?.shortTitle).toBe('Eco Pizza');

    const firstAdjacent = getAdjacentProjects('eco-pizza');
    expect(firstAdjacent.previous).toBeNull();
    expect(firstAdjacent.next?.slug).toBe('notificaciones-stock');

    const lastAdjacent = getAdjacentProjects('sistema-documental');
    expect(lastAdjacent.previous?.slug).toBe('reconocimiento-emociones');
    expect(lastAdjacent.next).toBeNull();

    expect(getProjectBySlug('inexistente')).toBeUndefined();
  });
});
