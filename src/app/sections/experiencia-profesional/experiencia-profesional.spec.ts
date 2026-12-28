import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExperienciaProfesional } from './experiencia-profesional';

describe('ExperienciaProfesional', () => {
  let component: ExperienciaProfesional;
  let fixture: ComponentFixture<ExperienciaProfesional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienciaProfesional],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienciaProfesional);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
