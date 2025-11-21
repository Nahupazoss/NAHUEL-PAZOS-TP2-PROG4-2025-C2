import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Usuario } from './entities/usuario.entity';
import { Model } from 'mongoose';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectModel(Usuario.name) public instModel: Model<Usuario>,
    private jwtService: JwtService
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) 
  {
    const documento = new this.instModel({
      ...createUsuarioDto,
    });
    const guardado = await documento.save();
    return guardado;
  }

  async login(loginDto: any) 
  {
    const { correo, password } = loginDto;
    const usuario = await this.instModel.findOne({ correo });

    
    if (!usuario) throw new UnauthorizedException('Usuario no encontrado');
    if (!usuario.isActive)throw new UnauthorizedException('Usuario deshabilitado por un administrador');

    const isPasswordValid = await bcrypt.compare(password, usuario.password);
    if (!isPasswordValid)
    throw new UnauthorizedException('Contraseña incorrecta');

    // Creamos el token JWT
   const payload = {
    sub: usuario._id,
    username: usuario.username,
    role: usuario.role
  };
    const token = this.jwtService.sign(payload);

    // Devolvemos el usuario sin la contraseña
    const { password: _, ...userWithoutPass } = usuario.toObject();

    return { ...userWithoutPass, token };
  }


  async toggleUsuario(id: string) 
  {
    const usuario = await this.instModel.findById(id);

    if (!usuario) throw new UnauthorizedException('Usuario no encontrado');

    usuario.isActive = !usuario.isActive;
    await usuario.save();

    return { message: `Usuario ${usuario.isActive ? 'habilitado' : 'deshabilitado'}` };
  }

  findAll() {
    return this.instModel.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    console.log(updateUsuarioDto);
    return `This action updates a #${id} usuario`;
  }

  async remove(id: string) 
  {
    const usuario = await this.instModel.findByIdAndDelete(id);
    if (!usuario) 
    {
      throw new UnauthorizedException('Usuario no encontrado');
    }
    return { message: 'Usuario eliminado correctamente' };
}
}
