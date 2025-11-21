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
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class Usuarios implements OnInit {

  usuarios: any[] = [];
  formUsuario: FormGroup;
  imagenFile: File | null = null;

  private usuarioService = inject(Usuario);
  private supabaseService = inject(Supabase);
  private toast = inject(ToastrService);

  constructor(public auth: Auth, private fb: FormBuilder) {

    // ⭐ FORMULARIO REACTIVO COMPLETO
    this.formUsuario = this.fb.group({
 nombre: ['', Validators.required],
  apellido: ['', Validators.required],
  correo: ['', [Validators.required, Validators.email]],
  username: ['', Validators.required],
  password: ['', Validators.required],
  fechanacimiento: ['', Validators.required],
  descripcion: ['', Validators.required],
  fotoUrl: [''], // ⛔ YA NO ES REQUIRED
  role: ['usuario', Validators.required]
    });
  }

  ngOnInit() {
    if (this.auth.isAdmin()) {
      this.auth.getUsuarios().subscribe(users => {
        this.usuarios = users;
      });
    }
  }

  // ⭐ CREAR USUARIO DESDE ADMIN
  async agregarUsuario() {
     console.log("CLICK DETECTADO");
    if (this.formUsuario.invalid) {
      console.log("FORM INVALIDO");
      this.toast.error('Formulario inválido');
      this.formUsuario.markAllAsTouched();
      return;
    }

    if (!this.imagenFile) {
      console.log("Debes seleccionar una imagen");
      this.toast.error('Debes seleccionar una imagen');
      return;
    }

    try {
      // 1. Subir imagen a Supabase
      const filePath = `fotos/${Date.now()}_${this.imagenFile.name}`;
      const { error: uploadError } =
        await this.supabaseService.uploadFile('fotos', filePath, this.imagenFile);

      if (uploadError) throw new Error('Error al subir imagen');

      // 2. Obtener la URL pública
      const publicUrl = await this.supabaseService.getPublicUrl('fotos', filePath);

      // 3. Cargar la URL dentro del FormGroup
      this.formUsuario.patchValue({ fotoUrl: publicUrl });

      const formValues = this.formUsuario.value;

      // 4. Construir usuario para MongoDB
      const usuario = {
        nombre: formValues.nombre,
        apellido: formValues.apellido,
        correo: formValues.correo,
        username: formValues.username,
        password: formValues.password,
        fechanacimiento: formValues.fechanacimiento,
        descripcion: formValues.descripcion,
        fotoUrl: publicUrl,
        role: formValues.role
      };

      // 5. Llamar al endpoint ADMIN
      this.auth.createUsuario(usuario).subscribe({
        next: () => {
          console.log("creado");
          this.toast.success('Usuario creado correctamente');
          this.formUsuario.reset();
          this.imagenFile = null;
          this.ngOnInit(); // refresca la lista
          
        },
        error: (err) => {
          console.error(err);
          this.toast.error('Error al registrar usuario');
          console.log("error al registrar");
        }
      });

    } catch (error) {
      this.toast.error('Error general al registrar usuario');
      console.log("error general");
    }
  }

  // ⭐ HABILITAR/DESHABILITAR
  toggleUsuario(id: string) {
    this.auth.toggleUsuario(id).subscribe(res => {
      this.auth.getUsuarios().subscribe(users => this.usuarios = users);
    });
  }

  // ⭐ ELIMINAR USUARIO
  eliminarUsuario(id: string) {
    this.auth.removeUsuario(id).subscribe(res => {
      this.auth.getUsuarios().subscribe(users => this.usuarios = users);
    });
  }

  // ⭐ Selección de imagen
  onFileSelected(event: any) {
    this.imagenFile = event.target.files[0] || null;
  }
}
