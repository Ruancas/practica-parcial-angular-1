import { Component, signal } from '@angular/core';
import { Recetas } from './components/recetas/recetas';

@Component({
  selector: 'app-root',
  imports: [Recetas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('parcial');
}
