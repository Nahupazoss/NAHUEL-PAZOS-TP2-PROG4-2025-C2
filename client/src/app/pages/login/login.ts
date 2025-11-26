import { Component } from '@angular/core';
import { Usuario } from '../../services/usuario';
import { ToastrService } from 'ngx-toastr';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login 
{
 constructor( private usuarioService: Usuario, private toastSv: ToastrService,private authService: Auth , private router : Router) {}

  onSubmit(event: Event) 
  {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const correo = (form.querySelector('#correo') as HTMLInputElement).value;
    const password = (form.querySelector('#password') as HTMLInputElement).value;

    const loginData = { correo, password };

    this.usuarioService.login(loginData).subscribe({
      next: (res: any) => {
        console.log('Login exitoso:', res);

        if (res && res.token) {
          this.authService.login(res.token, res);

          const { token, ...usuarioSinToken } = res;
          localStorage.setItem('user', JSON.stringify(usuarioSinToken));

          this.toastSv.success('✅ Login exitoso');
          this.router.navigate(['/miperfil']);
        } else {
          this.toastSv.error('Respuesta inválida del servidor', 'Error');
          localStorage.clear();
        }
      },
      error: (err) => {
        console.error(err);

        if (err.error.message === 'Usuario deshabilitado por un administrador')
        {
          this.toastSv.error('🚫 Tu cuenta está deshabilitada por un administrador.');
        } 
        else 
        {
          this.toastSv.error('Credenciales incorrectas o usuario no válido.');
        }

        localStorage.clear();
      }
    });

  }

}
