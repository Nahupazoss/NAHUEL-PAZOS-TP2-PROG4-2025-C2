import { Component, inject, OnInit } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loading',
  standalone: true, 
  imports: [],
  templateUrl: './loading.html',
  styleUrl: './loading.css',
})
export class Loading  implements OnInit
{
  private authService = inject(Auth);
  private router = inject(Router);

  ngOnInit()
  {
    this.validarToken();
  }

 validarToken() 
 {
    this.authService.autorizar().subscribe({
      next: () => {
        // Token válido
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
