import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Usuario 
{
  private apiUrl = 'http://localhost:3000/usuario'; //  URL de tu backend NestJS

  constructor(private http: HttpClient) {}

  registrarUsuario(usuario: any): Observable<any> 
  {
    return this.http.post(this.apiUrl, usuario);
  }

  login(credentials: { correo: string; password: string }) 
  {
    return this.http.post('http://localhost:3000/usuario/login', credentials);
  }
}
