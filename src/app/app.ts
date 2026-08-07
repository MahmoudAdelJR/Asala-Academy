import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './core/shell/header/header';
import { FooterComponent } from './core/shell/footer/footer';
import { BackToTopComponent } from './core/shell/back-to-top/back-to-top';
import { LoadingBarComponent } from './core/shell/loading-bar/loading-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, BackToTopComponent, LoadingBarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
