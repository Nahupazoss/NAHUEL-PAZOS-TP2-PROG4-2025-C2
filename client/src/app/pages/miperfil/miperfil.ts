import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PublicacionesService } from '../../services/publicaciones-service';

@Component({
  selector: 'app-miperfil',
  imports: [CommonModule],
  templateUrl: './miperfil.html',
  styleUrl: './miperfil.css',
})
export class Miperfil 
{
  private publicacionesService = inject(PublicacionesService);

  usuario: any = {};
  ultimasPublicaciones: any[] = [];

  ngOnInit() 
  {
    // Traemos el usuario guardado en localStorage
    const userData = localStorage.getItem('user');

    if (userData) {
      this.usuario = JSON.parse(userData);

      // 💥 Si el usuario existe → pedir sus últimas 3 publicaciones
      this.cargarUltimasPublicaciones();
    }
  }

  cargarUltimasPublicaciones() 
  {
    this.publicacionesService
      .obtenerUltimasPublicaciones(this.usuario._id)
      .subscribe({
        next: (res) => this.ultimasPublicaciones = res,
        error: (err) => console.error('Error obteniendo publicaciones', err),
      });
  }
}
