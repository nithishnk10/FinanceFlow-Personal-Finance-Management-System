import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router,NavigationEnd  } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.showNavbar =
          this.router.url !== '/login' &&
          this.router.url !== '/register';
      });
  }

  protected readonly title = signal('frontend');

  private authService = inject(AuthService);
  private router = inject(Router);
  showNavbar = true;

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
