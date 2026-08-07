import { Component, inject, signal } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-loading-bar',
  standalone: true,
  templateUrl: './loading-bar.html',
  styleUrl: './loading-bar.scss'
})
export class LoadingBarComponent {
  private router = inject(Router);
  readonly isLoading = signal(false);

  constructor() {
    this.router.events.pipe(
      filter(e => e instanceof NavigationStart || e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError)
    ).subscribe(event => {
      this.isLoading.set(event instanceof NavigationStart);
    });
  }
}
