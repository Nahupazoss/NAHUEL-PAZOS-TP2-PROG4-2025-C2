import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Supabase } from '../../services/supabase';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { PublicacionesService } from '../../services/publicaciones-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-subir-publicacion',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './subir-publicacion.html',
  styleUrl: './subir-publicacion.css',
})
export class SubirPublicacion 
{
  private fb = inject(FormBuilder);
  private supabaseService = inject(Supabase);
  private publicacionesService = inject(PublicacionesService);
  private toast = inject(ToastrService);
  private router = inject(Router);

  form!: FormGroup;
  imagePreview: string | ArrayBuffer | null = null;

  ngOnInit() {
    this.form = this.fb.group({
      descripcion: ['', [Validators.required, Validators.minLength(3)]],
      imagen: [null, Validators.required],
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.form.patchValue({ imagen: file });
      this.form.get('imagen')?.updateValueAndValidity();

      // Previsualizar imagen
      const reader = new FileReader();
      reader.onload = () => (this.imagePreview = reader.result);
      reader.readAsDataURL(file);
    }
  }

  async onSubmit() 
  {
    
    if (!this.form.valid) {
      this.toast.error('❌ Debes completar todos los campos');
      this.form.markAllAsTouched();
      return;
    }

    // Obtener token del localStorage
    const token = localStorage.getItem('token');
    if (!token) {
      this.toast.error('⚠️ No estás autenticado');
      this.router.navigate(['/login']);
      return;
    }

    // Decodificar token (sin validar en servidor)
    // Decodificar token (sin validar en servidor)
const payload = JSON.parse(atob(token.split('.')[1]));
const usuarioId = payload.sub; // <- el campo correcto

const file = this.form.value.imagen;
const descripcion = this.form.value.descripcion;

    try {
      // Subir imagen a Supabase
      const filePath = `publicaciones/${Date.now()}_${file.name}`;
      const { data, error } = await this.supabaseService.uploadFile('fotos', filePath, file);

      if (error) {
        console.error('Error al subir imagen:', error);
        this.toast.error('❌ Error al subir la imagen');
        return;
      }

      const publicUrl = await this.supabaseService.getPublicUrl('fotos', filePath);

      // Crear publicación
      const publicacion = {
        usuarioId,
        descripcion,
        imageUrl: publicUrl,
      };
      console.log('Publicación enviada:', publicacion);

      this.publicacionesService.crearPublicacion(publicacion).subscribe({
        next: () => {
          this.toast.success('✅ Publicación creada con éxito');
          this.form.reset();
          this.imagePreview = null;
          this.router.navigate(['/publicaciones']);
        },
        error: (err) => {
          console.error('Error al crear publicación:', err);
          this.toast.error('❌ No se pudo crear la publicación');
        },
      });
    } catch (err) {
      console.error('Error general:', err);
      this.toast.error('⚠️ Error al procesar la publicación');
    }
  }

}
