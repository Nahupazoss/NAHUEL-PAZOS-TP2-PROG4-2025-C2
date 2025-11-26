import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UpdatePublicacioneDto } from './dto/update-publicacione.dto';
import { Publicacion } from './entities/publicacione.entity';
import { CreatePublicacionDto } from './dto/create-publicacione.dto';
import { SortOrder } from 'mongoose';

@Injectable()
export class PublicacionesService 
{
  constructor(@InjectModel(Publicacion.name)private readonly publicacionModel: Model<Publicacion>,) {}

  // 🟢 Crear una publicación
  async create(createPublicacionDto: CreatePublicacionDto): Promise<Publicacion> 
  {
    const nueva = new this.publicacionModel({
      ...createPublicacionDto,
      fecha: new Date(),
      likes: [],
      comentarios: [],
    });
    return await nueva.save();
  }

  async findAll(query: { sort?: string; page?: number; limit?: number }) 
  {
    const sortBy = query.sort || 'date';
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Number(query.limit) || 10);
    const skip = (page - 1) * limit;

    const sortOptions: Record<string, SortOrder> =
      sortBy === 'likes'
        ? { likes: -1 }
        : { fecha: -1 };

    const [publicaciones, total] = await Promise.all([
      this.publicacionModel
        .find()
        .populate('usuarioId', 'username fotoUrl')
        .populate('comentarios.usuarioId', 'username fotoUrl')
        .sort(sortOptions)    
        .skip(skip)
        .limit(limit)
        .exec(),

      this.publicacionModel.countDocuments()
    ]);

    return {
      total,
      page,
      limit,
      publicaciones,
    };
  }

  async findOne(id: string) 
  {
    return this.publicacionModel
    .findById(id)
    .populate('usuarioId', 'username fotoUrl')
    .populate('comentarios.usuarioId', 'username fotoUrl')
    .exec();
  }

  // 🟠 Actualizar una publicación (ej: cambiar descripción o imagen)
  async update(id: string, updateDto: UpdatePublicacioneDto): Promise<Publicacion> 
  {
    const publicacion = await this.publicacionModel.findByIdAndUpdate(id, updateDto, {
      new: true,
    });
    if (!publicacion) throw new NotFoundException('Publicación no encontrada');
    return publicacion;
  }

  // 🔴 Eliminar una publicación
  async remove(id: string, userId: string, userRole: string): Promise<void> 
  {
    const publicacion = await this.publicacionModel.findById(id);
    if (!publicacion) 
    {
      throw new NotFoundException('Publicación no encontrada');
    }

    // Si NO es dueño y NO es admin → No autorizado
    if (publicacion.usuarioId.toString() !== userId && userRole !== 'admin') 
    {
      throw new NotFoundException('No autorizado para eliminar esta publicación');
    }

  await this.publicacionModel.findByIdAndDelete(id);
}

  async agregarComentario(id: string, usuarioId: string, texto: string): Promise<Publicacion> 
  {
    const publicacion = await this.publicacionModel.findById(id);
    if (!publicacion) throw new NotFoundException('Publicación no encontrada');

    publicacion.comentarios.push({
      usuarioId: new Types.ObjectId(usuarioId),
      texto,
      fecha: new Date(),
    });

    await publicacion.save();

    // devolver la publicación con comentarios poblados (último comentario poblado)
    return this.publicacionModel.findById(id)
    .populate('usuarioId', 'username fotoUrl')
    .populate('comentarios.usuarioId', 'username fotoUrl')
    .exec() as unknown as Publicacion;
  }


  async toggleLike(id: string, userId: string): Promise<{ likesCount: number; liked: boolean }> 
  {
    const publicacion = await this.publicacionModel.findById(id);
    if (!publicacion) throw new NotFoundException('Publicación no encontrada');

    const uid = userId.toString();
    const idx = publicacion.likes.findIndex((x: any) => x.toString() === uid);

    if (idx >= 0) 
    {
      // quitar like
      publicacion.likes.splice(idx, 1);
      await publicacion.save();
      return { likesCount: publicacion.likes.length, liked: false };
    } 
    else 
    {
      // agregar like
      publicacion.likes.push(new Types.ObjectId(userId));
      await publicacion.save();
      return { likesCount: publicacion.likes.length, liked: true };
    
    }
  }

  
  async obtenerUltimasPublicaciones(usuarioId: string)
  {
    return await this.publicacionModel
    .find({ usuarioId })               
    .sort({ fecha: -1 })               
    .limit(3)                          
    .exec();
  }

    async editarComentario(
    pubId: string,
    comentarioId: string,
    userId: string,
    nuevoTexto: string
  ) {
    const publicacion = await this.publicacionModel.findById(pubId);
    if (!publicacion) throw new NotFoundException('Publicación no encontrada');

    const comentario = (publicacion.comentarios as any).id(comentarioId);
    if (!comentario) throw new NotFoundException('Comentario no encontrado');

    // ❌ Si no es el dueño del comentario → no puede editar
    if (comentario.usuarioId.toString() !== userId) {
      throw new NotFoundException('No autorizado para editar este comentario');
    }

    comentario.texto = nuevoTexto;
    comentario.editado = true;
    await publicacion.save();

    return {
      mensaje: 'Comentario editado',
      comentarioActualizado: comentario,
    };
  }


}
