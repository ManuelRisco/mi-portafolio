import { Component } from '@angular/core';
import { PROYECTOS } from './data';
import { ProyectoCard } from './proyecto-card/proyecto-card';

@Component({
  selector: 'app-proyectos',
  imports: [ProyectoCard],
  styleUrl: './proyectos.css',
  templateUrl: './proyectos.html',
})
export class Proyectos {
  readonly proyectos = PROYECTOS;
}
