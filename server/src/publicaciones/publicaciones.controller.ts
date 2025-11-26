import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  Query,
} from '@nestjs/common';
import { PublicacionesService } from './publicaciones.service';

import { UpdatePublicacioneDto } from './dto/update-publicacione.dto';
import { CreatePublicacionDto } from './dto/create-publicacione.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('publicaciones')
export class PublicacionesController {
  constructor(private readonly publicacionesService: PublicacionesService) {}

  // Crear una publicación
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Req() req, @Body() dto: CreatePublicacionDto) 
  {
    return this.publicacionesService.create({
     ...dto,
      usuarioId: req.user.id,    // OK
    }   as any); // <--- FIX rápido
  }



  // Obtener todas las publicaciones
  @Get()
  findAll(
  @Query('sort') sort?: string,
  @Query('page') page?: number,
  @Query('limit') limit?: number) 
  {
    return this.publicacionesService.findAll({ sort, page, limit });
  }

  @Get('ultimas/:usuarioId')
  async obtenerUltimasPublicaciones(@Param('usuarioId') usuarioId: string) 
  {
    return this.publicacionesService.obtenerUltimasPublicaciones(usuarioId);
  }


  // Obtener una publicación por ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.publicacionesService.findOne(id);
  }

  // Actualizar publicación
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePublicacioneDto) {
    return this.publicacionesService.update(id, dto);
  }

  // Eliminar publicación
  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Req() req, @Param('id') id: string) 
  {
    return this.publicacionesService.remove(id, req.user.id, req.user.role);
  }


  // Agregar comentario
  @UseGuards(AuthGuard('jwt'))
  @Post(':id/comentarios')
  agregarComentario(@Req() req, @Param('id') id: string, @Body() body: any) 
  {
    return this.publicacionesService.agregarComentario(id, req.user.id, body.texto);
  }

  // Dar like
  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/like')
  like(@Req() req, @Param('id') id: string) 
  {
    return this.publicacionesService.toggleLike(id, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
@Patch(':pubId/comentarios/:comentarioId')
editarComentario(
  @Req() req,
  @Param('pubId') pubId: string,
  @Param('comentarioId') comentarioId: string,
  @Body('texto') texto: string
) {
  return this.publicacionesService.editarComentario(
    pubId,
    comentarioId,
    req.user.id,
    texto
  );
}


}
