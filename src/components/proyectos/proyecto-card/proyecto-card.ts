import { Component, input } from '@angular/core';
import { Proyecto } from '../data/proyecto.model';

@Component({
  selector: 'app-proyecto-card',
  styleUrl: './proyecto-card.css',
  templateUrl: './proyecto-card.html',
})
export class ProyectoCard {
  readonly proyecto = input.required<Proyecto>();
}
