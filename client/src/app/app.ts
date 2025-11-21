import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./pages/navbar/navbar";
import { ReactiveFormsModule } from '@angular/forms';
import { Loading } from "./pages/loading/loading";
import { CommonModule } from '@angular/common';
import { Auth } from './services/auth';
import { TokenTimer } from './services/token-timer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, ReactiveFormsModule, Loading, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  loading = signal(false);

  constructor(private authService: Auth, private router: Router,private tokenTimer : TokenTimer) {}

  ngOnInit() 
  {

    // 🔍 solo si estoy en "/"
    if (this.router.url === "/") {

      this.loading.set(true);

      // Mostrar el spinner 1 segundo
      setTimeout(() => {
        this.loading.set(false);
      }, 1000);

      // Validar token al cargar la app
      this.authService.autorizar().subscribe({
        next: () => {
          // Token válido → ir a publicaciones
          this.router.navigate(['/publicaciones']);
        },
        error: () => {
          // Token inválido
          localStorage.removeItem('token');
          this.router.navigate(['/login']);
        }
      });
    }
  }
}
