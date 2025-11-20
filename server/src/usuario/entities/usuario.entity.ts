import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as bcrypt from "bcrypt";
import mongoose from "mongoose";
import type { ObjectId } from "mongoose";


@Schema()
export class Usuario 
{
    _id : ObjectId;

    @Prop({required : true})
    nombre: string;

    @Prop({required : true})
    apellido: string;

    @Prop({required : true, unique: true})
    correo: string;

    @Prop({required : true, unique: true})
    username: string;

    @Prop({required : true})
    password: string;

    @Prop({required : true})
    fechanacimiento: Date;

    @Prop({required : true})
    descripcion : string;

    @Prop({required : true})
    fotoUrl : string;
    
    @Prop({ default: 'usuario' }) // 👈 NUEVO
    role: string;

    @Prop({ default: true }) // 👈 NUEVO
    isActive: boolean;
}

export const UsuarioSchema = SchemaFactory.createForClass(Usuario);

// encripta automáticamente la contraseña antes de guardar
UsuarioSchema.pre('save', async function (next) 
{
  const user = this as any;

  if (!user.isModified('password')) return next(); // si no se cambió, sigue

  try 
  {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
    next();
  } 
  catch (err) 
  {
    next(err);
  }
});