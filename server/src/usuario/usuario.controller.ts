import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { LoginUsuarioDto } from './dto/login-usuario.dto';
import { AuthGuard } from '@nestjs/passport';
import { AdminRoleGuard } from 'src/auth/admin.strategy';
import { JwtService } from '@nestjs/jwt';

@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService,private readonly jwtService:JwtService ) {}

  @Post()
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuarioService.create(createUsuarioDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginUsuarioDto) {
  return this.usuarioService.login(loginDto);
  }

   @Get('autorizar')
    @UseGuards(AuthGuard('jwt'))
    autorizar(@Request() req) 
    {
      return {
        message: 'Token válido',
        user: req.user
      };
  }

  @UseGuards(AuthGuard('jwt'), AdminRoleGuard)
  @Post('admin')
  createAdmin(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuarioService.create(createUsuarioDto);
  }

  @Get()
  findAll() {
    return this.usuarioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usuarioService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return this.usuarioService.update(+id, updateUsuarioDto);
  }

  @UseGuards(AuthGuard('jwt'), AdminRoleGuard)
  @Delete(':id')
  remove(@Param('id') id: string) 
  {
    return this.usuarioService.remove(id);
  }

  @UseGuards(AuthGuard('jwt'), AdminRoleGuard)
  @Patch('toggle/:id')
  toggleUsuario(@Param('id') id: string) 
  {
    return this.usuarioService.toggleUsuario(id);
  }

  @Post('refresh')
  @UseGuards(AuthGuard('jwt'))
  refreshToken(@Request() req) 
  {
    const payload = 
    {
      sub: req.user.id,
      username: req.user.username,
      role: req.user.role
    };

    const token = this.jwtService.sign(payload);

    return { token };
  }


}
