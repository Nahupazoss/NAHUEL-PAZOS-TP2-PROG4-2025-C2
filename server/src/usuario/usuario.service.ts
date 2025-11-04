import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Usuario } from './entities/usuario.entity';
import { Model } from 'mongoose';

@Injectable()
export class UsuarioService {

  constructor(@InjectModel(Usuario.name) private instModel : Model<Usuario>)
  {

  }

  async create(createUsuarioDto: CreateUsuarioDto) 
  {
    const documento = new this.instModel(createUsuarioDto);
    console.log(documento);
    const guardado = await documento.save();

    return guardado;
  }

  findAll() {
    return `This action returns all usuario`;
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    console.log(updateUsuarioDto);
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
