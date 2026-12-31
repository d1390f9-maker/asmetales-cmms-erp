import { Controller, Get, Post, Delete, Param, Body, Query, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './comment.entity';
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

class CreateCommentDto {
  @IsString()
  @IsNotEmpty()
  entidad_tipo: string;

  @IsNumber()
  entidad_id: number;

  @IsString()
  @IsNotEmpty()
  contenido: string;
}

@Controller('comments')
@UseGuards(JwtAuthGuard)
export class CommentsController {
  constructor(
    @InjectRepository(Comment)
    private readonly repo: Repository<Comment>,
  ) {}

  @Get()
  async list(
    @Req() req: any,
    @Query('entidad_tipo') entidadTipo: string,
    @Query('entidad_id') entidadId: string,
  ) {
    const where: any = { empresa_id: req.user.empresa_id };
    if (entidadTipo) where.entidad_tipo = entidadTipo;
    if (entidadId) where.entidad_id = parseInt(entidadId, 10);
    return this.repo.find({ where, order: { created_at: 'DESC' }, take: 100 });
  }

  @Post()
  async create(@Body() dto: CreateCommentDto, @Req() req: any) {
    const comment = this.repo.create({
      empresa_id: req.user.empresa_id,
      entidad_tipo: dto.entidad_tipo,
      entidad_id: dto.entidad_id,
      contenido: dto.contenido,
      autor: req.user.nombre || req.user.email,
      autor_id: req.user.sub,
    });
    return this.repo.save(comment);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const comment = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!comment) throw new NotFoundException('Comentario no encontrado');
    await this.repo.remove(comment);
    return { deleted: true };
  }
}
