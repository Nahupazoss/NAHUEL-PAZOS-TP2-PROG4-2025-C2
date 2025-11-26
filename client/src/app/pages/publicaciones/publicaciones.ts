import { Component, inject, OnInit } from '@angular/core';
import { PublicacionesService } from '../../services/publicaciones-service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';
import { VerPublicacionModal } from '../ver-publicacion-modal/ver-publicacion-modal';

@Component({
  selector: 'app-publicaciones',
  imports: [FormsModule,CommonModule,ReactiveFormsModule,VerPublicacionModal],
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
  comentarios: { [key: string]: string } = {}; 
  public mostrarModal = false;
  public publicacionSeleccionada: any = null;
  modoEdicion = false;
  comentarioEditando: any = null;
  textoEditado = '';
  pubEditandoId: string | null = null;
  page = 1;
  limit = 5;
  total = 0;


  ngOnInit() 
  {
    this.cargarPublicaciones();
  }

  cargarPublicaciones(orden: string = this.ordenSeleccionado) 
  {
    this.publicacionesService
      .obtenerPublicaciones(this.page, this.limit, orden)
      .subscribe({
        next: (res: any) => {
          this.publicaciones = res.publicaciones;
          this.total = res.total;
        },
        error: () => {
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

  comentar(data: string | { id: string; texto: string }) {

    let id: string;
    let texto: string;

    // 📌 Caso 1 — Modal envía objeto
    if (typeof data === 'object') {
      id = data.id;
      texto = data.texto.trim();
    }
    // 📌 Caso 2 — Lista envía string id (y usa this.comentarios)
    else {
      id = data;
      texto = this.comentarios[id]?.trim() || '';
    }

    // Validaciones
    if (!texto) {
      this.toast.warning('✏️ Escribe un comentario antes');
      return;
    }

    this.publicacionesService.agregarComentario(id, texto).subscribe({
      next: () => {
        this.toast.success('💬 Comentario agregado');

        // limpiar input en lista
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

  paginaAnterior() 
  {
    if (this.page > 1) {
      this.page--;
      this.cargarPublicaciones();
    }
  }

  paginaSiguiente() 
  {
    if (this.page * this.limit < this.total) {
      this.page++;
      this.cargarPublicaciones();
    }
  }

  abrirPublicacion(pub: any) 
  {
    this.publicacionSeleccionada = pub;
    this.mostrarModal = true;
  }

  cerrarModal() 
  {
    this.mostrarModal = false;
    this.publicacionSeleccionada = null;
  }

  activarEdicion(pubId: string, coment: any) 
  {
    this.modoEdicion = true;
    this.pubEditandoId = pubId;
    this.comentarioEditando = coment;
    this.textoEditado = coment.texto;
  }

  guardarEdicion() {
  if (!this.pubEditandoId || !this.comentarioEditando) return;

  const pubId = this.pubEditandoId;
  const comentarioId = this.comentarioEditando._id;
  const nuevoTexto = this.textoEditado.trim();

  if (!nuevoTexto) {
    this.toast.warning("Escribe algo antes de guardar");
    return;
  }

  this.publicacionesService.editarComentario(pubId, comentarioId, nuevoTexto)
    .subscribe({
      next: () => {
        this.toast.success("✏️ Comentario editado");

        // limpiar estado
        this.modoEdicion = false;
        this.pubEditandoId = null;
        this.comentarioEditando = null;
        this.textoEditado = "";

        // refrescar publicaciones
        this.cargarPublicaciones();
      },
      error: () => {
        this.toast.error("❌ Error al editar el comentario");
      }
    });
}

cancelarEdicion() {
  this.modoEdicion = false;
  this.pubEditandoId = null;
  this.comentarioEditando = null;
  this.textoEditado = '';
}

}
