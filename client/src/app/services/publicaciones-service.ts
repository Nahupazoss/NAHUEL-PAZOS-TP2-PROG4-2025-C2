import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/publicaciones'; 

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  // Crear publicación
  crearPublicacion(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, data, { headers: this.getAuthHeaders() });
  }

  // Obtener todas las publicaciones (no necesita token si es público)
  obtenerPublicaciones(orden: string = 'date'): Observable<any[]> 
  {
    return this.http.get<any[]>(`${this.apiUrl}?sort=${orden}`);
  }


  // Obtener publicaciones de un usuario específico
  obtenerPorUsuario(usuarioId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/usuario/${usuarioId}`, { headers: this.getAuthHeaders() });
  }

  // Agregar comentario a una publicación
  agregarComentario(id: string, texto: string) {
    return this.http.post(`${this.apiUrl}/${id}/comentarios`, { texto }, { headers: this.getAuthHeaders() });
  }

  // Dar o quitar like
  toggleLike(publicacionId: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${publicacionId}/like`, {}, { headers: this.getAuthHeaders() });
  }

  // Eliminar publicación
  eliminarPublicacion(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

  obtenerUltimasPublicaciones(usuarioId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/ultimas/${usuarioId}`, { headers: this.getAuthHeaders() });
  }
}
