import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './templateComponents/header/header';
import { Footer } from './templateComponents/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CV-Site');
}
