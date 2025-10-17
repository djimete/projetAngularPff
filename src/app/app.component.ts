import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ConnexionComponent} from './pages/connexion/connexion.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ConnexionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular_working_and_express';
}
