import { Component, inject, OnInit } from '@angular/core';
import { PublicacionesService } from '../../services/publicaciones-service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-publicaciones',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './publicaciones.html',
  styleUrl: './publicaciones.css',
})
export class Publicaciones implements OnInit 
{

  ordenSeleccionado = 'date';
  private publicacionesService = inject(PublicacionesService);
  private toast = inject(ToastrService);
  public auth = inject(Auth); 
  public confirmDeleteId: string | null = null;
  publicaciones: any[] = [];
  comentarios: { [key: string]: string } = {}; // comentario temporal por publicación

  ngOnInit() 
  {
    this.cargarPublicaciones();
  }

  cargarPublicaciones(orden: string = 'date') 
  {
    this.publicacionesService.obtenerPublicaciones(orden).subscribe({
      next: (res) => {
        this.publicaciones = res;
        console.log("📌 Publicaciones recibidas:", this.publicaciones);
      },
      error: (err) => {
        console.error(err);
        this.toast.error('❌ Error al cargar las publicaciones');
      },
    });
  }

  darLike(id: string) 
  {
    this.publicacionesService.toggleLike(id).subscribe({
    next: () => {
    this.toast.success('❤️ Like agregado');
    this.cargarPublicaciones(); // refresca la lista
    },
    error: () => this.toast.error('❌ Error al dar like'),
    });
  }

  comentar(id: string)
  {
      const texto = this.comentarios[id]?.trim();

      if (!texto) 
      {
        this.toast.warning('✏️ Escribe un comentario antes');
        return;
      }

      const token = localStorage.getItem('token');

      if (!token) 
      {
        this.toast.error('⚠️ No estás autenticado');
        return;
      }

      const payload = JSON.parse(atob(token.split('.')[1]));
      const usuarioId = payload.sub;

      this.publicacionesService.agregarComentario(id, texto).subscribe({
      next: () => 
      {
        this.toast.success('💬 Comentario agregado');
        this.comentarios[id] = '';
        this.cargarPublicaciones();
      },
      error: () => this.toast.error('❌ Error al comentar'),
      });
    }

    trackByPublicacion(index: number, publicacion: any) {
    return publicacion.id ?? publicacion._id ?? index;
  }

  cambiarOrden() 
  {
    this.cargarPublicaciones(this.ordenSeleccionado);
  }

 abrirConfirmacion(id: string) 
 {
  this.confirmDeleteId = id;
  }

  eliminarPublicacion(id: string) 
  {
    this.publicacionesService.eliminarPublicacion(id).subscribe({
      next: () => {
        this.toast.success("🗑️ Publicación eliminada");
        this.confirmDeleteId = null;
        this.cargarPublicaciones();
      },
      error: () => {
        this.toast.error("❌ No autorizado para eliminar esta publicación");
        this.confirmDeleteId = null;
      }
    });
  }
}
