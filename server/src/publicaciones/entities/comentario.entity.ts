import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ _id: false })
export class Comentario 
{
 @Prop({ type: Types.ObjectId, ref: 'Usuario', required: true })
  usuarioId: Types.ObjectId;

  @Prop({ required: true })
  texto: string;

  @Prop({ default: Date.now })
  fecha: Date;

  @Prop({ default: false })
  editado?: boolean;
}

export const ComentarioSchema = SchemaFactory.createForClass(Comentario);
