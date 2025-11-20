import { Component, inject } from '@angular/core';
import { Usuario } from '../../services/usuario';
import { Supabase } from '../../services/supabase';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { 
  FormGroup, 
  FormControl, 
  Validators, 
  AbstractControl, 
  ValidationErrors, 
  ReactiveFormsModule, 
  FormsModule 
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro 
{

  private usuarioService = inject(Usuario);
  private supabaseService = inject(Supabase);
  private toast = inject(ToastrService);
  private router = inject(Router);

  imagenFile: File | null = null;

  formRegisterGroup = new FormGroup(
  {
    nombre: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]),
    apellido: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    username: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required]),
    fechaNacimiento: new FormControl('', [Validators.required]),
    descripcion: new FormControl('', [Validators.required, Validators.minLength(10)]),
  }, { validators: [Registro.passwordsMatchValidator] }); 
  

  static passwordsMatchValidator(form: AbstractControl): ValidationErrors | null 
  {
    const pass = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;

    if (!pass || !confirm) return null;

    return pass === confirm ? null : { noCoinciden: true };
  }

  onFileSelected(event: any) 
  {
    this.imagenFile = event.target.files[0] || null;
  }

  async onSubmit(): Promise<void> {

    if (this.formRegisterGroup.invalid) 
    {
      this.toast.error('❌ Formulario inválido');
      this.formRegisterGroup.markAllAsTouched();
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

      const formValues = this.formRegisterGroup.value;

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
        perfil: 'usuario',
      };

      this.usuarioService.registrarUsuario(usuario).subscribe(
      {
        next: () => 
        {
          this.toast.success('✅ Usuario registrado correctamente');
          this.formRegisterGroup.reset();
          this.router.navigate(['/login']);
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
}
