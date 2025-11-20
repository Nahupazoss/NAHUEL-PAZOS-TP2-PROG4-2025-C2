import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth 
{
 private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  private apiUrl = 'http://localhost:3000';
  constructor(private http: HttpClient) {}

  private checkToken(): boolean {
    const token = localStorage.getItem('token');
    return !!token; // true si hay token
  }

  login(token: string) {
    localStorage.setItem('token', token);
    this.isLoggedInSubject.next(true);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isLoggedInSubject.next(false);
  }

  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  autorizar() 
  {
    return this.http.get(`${this.apiUrl}/usuario/autorizar`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });

  }
}
