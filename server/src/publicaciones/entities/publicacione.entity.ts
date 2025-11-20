import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Comentario, ComentarioSchema } from './comentario.entity';
import { Usuario } from 'src/usuario/entities/usuario.entity';

@Schema({ collection: 'publicaciones' })
export class Publicacion extends Document 
{
  @Prop({ type: Types.ObjectId, ref: 'Usuario', required: true })
  usuarioId: Types.ObjectId;

  @Prop({ required: true })
  descripcion: string;

  @Prop({ required: true })
  imageUrl: string;

  @Prop({ type: [Types.ObjectId], ref: 'Usuario', default: [] })
  likes: Types.ObjectId[];

  @Prop({ type: [ComentarioSchema], default: [] })
  comentarios: Comentario[];

  @Prop({ default: Date.now })
  fecha: Date;  
}

export const PublicacionSchema = SchemaFactory.createForClass(Publicacion);
