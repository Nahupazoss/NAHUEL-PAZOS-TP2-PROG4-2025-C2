import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ver-publicacion-modal',
  imports: [FormsModule],
  templateUrl: './ver-publicacion-modal.html',
  styleUrl: './ver-publicacion-modal.css',
})
export class VerPublicacionModal 
{
  @Input() publicacion: any;
  @Output() cerrar = new EventEmitter<void>();
  @Output() like = new EventEmitter<string>();
  @Output() comentar = new EventEmitter<{id: string, texto: string}>();

  nuevoComentario = '';

  emitirLike() 
  {
    this.like.emit(this.publicacion._id);
  }

  emitirComentario() 
  {
    if (!this.nuevoComentario.trim()) return;
    this.comentar.emit({
      id: this.publicacion._id,
      texto: this.nuevoComentario
    });
    this.nuevoComentario = '';
  }



}
