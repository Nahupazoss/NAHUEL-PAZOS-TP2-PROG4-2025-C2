import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioService } from 'src/usuario/usuario.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usuarioService: UsuarioService,
    private jwtService: JwtService,
  ) {}

  // Login: verifica credenciales y devuelve token
  async validateUser(correo: string, password: string) {
    const usuario = await this.usuarioService.instModel.findOne({ correo });
    if (!usuario) throw new UnauthorizedException('Usuario no encontrado');

    const isPasswordValid = await bcrypt.compare(password, usuario.password);
    if (!isPasswordValid) throw new UnauthorizedException('Contraseña incorrecta');

    const { password: _, ...userWithoutPass } = usuario.toObject();
    return userWithoutPass;
  }

  async login(usuario: any) {
    const payload = { sub: usuario._id, username: usuario.username };
    return {
      access_token: this.jwtService.sign(payload),
      usuario,
    };
  }
}
