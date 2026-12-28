import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InformacionPersonal } from './sections/informacion-personal/informacion-personal';
import { ExperienciaProfesional } from './sections/experiencia-profesional/experiencia-profesional';
import { Footer } from './sections/footer/footer';
import { Navbar } from './sections/navbar/navbar';
import { Proyectos } from './sections/proyectos/proyectos';
import { Tecnologias } from './sections/tecnologias/tecnologias';

@Component({
  imports: [RouterOutlet, InformacionPersonal, ExperienciaProfesional, Footer, Navbar, Proyectos, Tecnologias],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mi-portafolio');
}
