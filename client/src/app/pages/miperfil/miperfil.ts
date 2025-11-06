import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-miperfil',
  imports: [CommonModule],
  templateUrl: './miperfil.html',
  styleUrl: './miperfil.css',
})
export class Miperfil 
{
  usuario: any = {};

  ngOnInit() 
  {
    // Traemos el usuario guardado en localStorage
    const userData = localStorage.getItem('user');
    if (userData)
    {
      this.usuario = JSON.parse(userData);
    }
  }

}
