import { Component, inject, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../services/auth';
import { CommonModule } from '@angular/common';
import { Usuario } from '../../../services/usuario';
import { Supabase } from '../../../services/supabase';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.css'],
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule] 
})
export class Usuarios implements OnInit 
{
  usuarios: any[] = [];
  formUsuario: FormGroup;
  imagenFile: File | null = null;
  private usuarioService = inject(Usuario);
  private supabaseService = inject(Supabase);
  private toast = inject(ToastrService);

  constructor(public auth: Auth, private fb: FormBuilder) 
  {
    // Inicializar formulario
    this.formUsuario = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      password: ['', Validators.required],
      fechanacimiento: ['', Validators.required],
      descripcion: ['', Validators.required],
      fotoUrl: ['', Validators.required],
      role: ['usuario', Validators.required] // default
    });
  }

  ngOnInit() 
  {
    if (this.auth.isAdmin()) 
    {
      this.auth.getUsuarios().subscribe(users => 
      {
        this.usuarios = users;
      });
    }
  }

  async agregarUsuario() 
  {

    if (this.formUsuario.invalid) 
    {
      this.toast.error('❌ Formulario inválido');
      this.formUsuario.markAllAsTouched();
      return;
    }

    if (!this.imagenFile) 
    {
      this.toast.error('⚠️ Debes seleccionar una imagen');
      return;
    }

    try 
    {
      const filePath = `fotos/${Date.now()}_${this.imagenFile.name}`;
      const { error: uploadError } =
      await this.supabaseService.uploadFile('fotos', filePath, this.imagenFile);

      if (uploadError) throw new Error('Error al subir la imagen');

      const publicUrl = await this.supabaseService.getPublicUrl('fotos', filePath);

      const formValues = this.formUsuario.value;

      const usuario = 
      {
        nombre: formValues.nombre!,
        apellido: formValues.apellido!,
        correo: formValues.correo!,
        username: formValues.username!,
        password: formValues.password!,
        fechanacimiento: formValues.fechaNacimiento!,
        descripcion: formValues.descripcion!,
        fotoUrl: publicUrl,
        perfil: formValues.role!,
      };

      this.usuarioService.registrarUsuario(usuario).subscribe(
      {
        next: () => 
        {
          this.toast.success('✅ Usuario registrado correctamente');
          this.formUsuario.reset();
        },
        error: (err: any) =>
        {
          console.error('Error en registro:', err);
          this.toast.error('❌ Error al registrar usuario');
        },
      });

    } 
    catch (err: any) 
    {
      console.error('Error general:', err);
      this.toast.error(`⚠️ ${err.message || 'Error general en el registro'}`);
    }
  
  }

  toggleUsuario(id: string) 
  {
    this.auth.toggleUsuario(id).subscribe(res => 
    {
      // refrescar listado
      this.auth.getUsuarios().subscribe(users => this.usuarios = users);
    });
  }

  eliminarUsuario(id: string) 
  {
    this.auth.removeUsuario(id).subscribe(res => 
    {
      this.auth.getUsuarios().subscribe(users => this.usuarios = users);
    });
  }
   
  onFileSelected(event: any) 
  {
    this.imagenFile = event.target.files[0] || null;
  }
}
