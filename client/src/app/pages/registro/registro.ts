import { Component } from '@angular/core';
import { Usuario } from '../../services/usuario';
import { Supabase } from '../../services/supabase';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-registro',
  imports: [],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro 
{
  constructor(private usuarioService: Usuario,private supabaseService: Supabase , private toastSv : ToastrService) {}

  async onSubmit(event: Event) 
  {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const file = formData.get('imagen') as File;

    try 
    {
      const filePath = `fotos/${Date.now()}_${file.name}`;
      const { data, error } = await this.supabaseService.uploadFile('fotos', filePath, file);

      if (error) 
      {
        this.toastSv.error('❌ Error al subir imagen:');
        return;
      }

      const publicUrl = await this.supabaseService.getPublicUrl('fotos', filePath);

      const usuario = {
        nombre: formData.get('nombre'),
        apellido: formData.get('apellido'),
        correo: formData.get('correo'),
        username: formData.get('username'),
        password: formData.get('password'),
        fechanacimiento: formData.get('fechaNacimiento'),
        descripcion: formData.get('descripcion'),
        fotoUrl: publicUrl,
      };

      this.usuarioService.registrarUsuario(usuario).subscribe({
        next: (res) => 
        {
          this.toastSv.success('✅ Usuario registrado correctamente');
        },
        error: (err) => 
        {
          this.toastSv.error('❌ Error al registrar usuario:');
        },
      });
    } 
    catch (error) 
    {
      this.toastSv.error('⚠️ Error general en el registro:');
      console.log(error);
    }
  }
}
