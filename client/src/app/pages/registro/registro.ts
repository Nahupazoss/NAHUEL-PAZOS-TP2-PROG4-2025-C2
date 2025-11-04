import { Component } from '@angular/core';
import { Usuario } from '../../services/usuario';
import { Supabase } from '../../services/supabase';

@Component({
  selector: 'app-registro',
  imports: [],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  constructor(
    private usuarioService: Usuario,
    private supabaseService: Supabase
  ) {}

  async onSubmit(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const file = formData.get('imagen') as File;

    try {
      // 🔹 1. Subimos la imagen a Supabase
      const filePath = `fotos/${Date.now()}_${file.name}`;
      const { data, error } = await this.supabaseService.uploadFile('perfiles', filePath, file);

      if (error) {
        console.error('❌ Error al subir imagen:', error);
        alert('Error al subir imagen');
        return;
      }

      // 🔹 2. Obtenemos la URL pública
      const publicUrl = await this.supabaseService.getPublicUrl('perfiles', filePath);

      // 🔹 3. Creamos el objeto usuario con la URL real
      const usuario = {
        nombre: formData.get('nombre'),
        apellido: formData.get('apellido'),
        correo: formData.get('correo'),
        username: formData.get('username'),
        password: formData.get('password'),
        fechanacimiento: formData.get('fechaNacimiento'),
        descripcion: formData.get('descripcion'),
        fotoUrl: publicUrl, // ✅ URL real subida a Supabase
      };

      // 🔹 4. Enviamos al backend NestJS
      this.usuarioService.registrarUsuario(usuario).subscribe({
        next: (res) => {
          console.log('✅ Usuario registrado correctamente:', res);
          alert('Usuario creado con éxito');
        },
        error: (err) => {
          console.error('❌ Error al registrar usuario:', err);
          alert('Ocurrió un error al registrar el usuario');
        },
      });
    } catch (error) {
      console.error('⚠️ Error general en el registro:', error);
      alert('Error inesperado durante el registro');
    }
  }
}
