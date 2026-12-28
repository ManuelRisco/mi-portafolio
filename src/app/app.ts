import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InformacionPersonal } from '../components/informacion-personal/informacion-personal';
import { ExperienciaProfesional } from '../components/experiencia-profesional/experiencia-profesional';
import { Footer } from '../components/footer/footer';
import { Navbar } from '../components/navbar/navbar';
import { Proyectos } from '../components/proyectos/proyectos';
import { Tecnologias } from '../components/tecnologias/tecnologias';

@Component({
  imports: [RouterOutlet, InformacionPersonal, ExperienciaProfesional, Footer, Navbar, Proyectos, Tecnologias],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mi-portafolio');
}
