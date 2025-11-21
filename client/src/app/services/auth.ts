import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TokenTimer } from './token-timer';

@Injectable({
  providedIn: 'root'
})
export class Auth 
{
 private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  private apiUrl = 'http://localhost:3000';
  constructor(private http: HttpClient, private tokenTimer : TokenTimer) {}

  private checkToken(): boolean {
    const token = localStorage.getItem('token');
    return !!token; // true si hay token
  }

  login(token: string, user: any) 
  {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    this.isLoggedInSubject.next(true);
    this.tokenTimer.startMonitoringToken();
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isLoggedInSubject.next(false);
  }

  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  getUser() 
  {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isAdmin(): boolean 
  {
    const user = this.getUser();
    return user?.role === 'admin';
  }

  autorizar() 
  {
    return this.http.get(`${this.apiUrl}/usuario/autorizar`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }

   // --------- Funciones de administración de usuarios ---------

  getUsuarios(): Observable<any> 
  {
    return this.http.get(`${this.apiUrl}/usuario`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

  createUsuario(data: any): Observable<any> 
  {
    return this.http.post(`${this.apiUrl}/usuario/admin`, data, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

  toggleUsuario(id: string): Observable<any> 
  {
    return this.http.patch(`${this.apiUrl}/usuario/toggle/${id}`, {}, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
}

  removeUsuario(id: string): Observable<any> 
  {
    return this.http.delete(`${this.apiUrl}/usuario/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

}
