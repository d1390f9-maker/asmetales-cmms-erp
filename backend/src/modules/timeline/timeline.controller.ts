import { Controller, Get, Post, Body, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityTimeline } from './timeline.entity';
import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

class CreateTimelineDto {
  @IsString()
  @IsNotEmpty()
  entidad_tipo: string;

  @IsNumber()
  entidad_id: number;

  @IsString()
  @IsNotEmpty()
  accion: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsOptional()
  cambios?: Record<string, any>;
}

@Controller('timeline')
@UseGuards(JwtAuthGuard)
export class TimelineController {
  constructor(
    @InjectRepository(ActivityTimeline)
    private readonly repo: Repository<ActivityTimeline>,
  ) {}

  @Get()
  async list(
    @Req() req: any,
    @Query('entidad_tipo') entidadTipo: string,
    @Query('entidad_id') entidadId: string,
    @Query('limit') limit?: string,
  ) {
    const where: any = { empresa_id: req.user.empresa_id };
    if (entidadTipo) where.entidad_tipo = entidadTipo;
    if (entidadId) where.entidad_id = parseInt(entidadId, 10);
    return this.repo.find({
      where,
      order: { created_at: 'DESC' },
      take: Math.min(parseInt(limit || '50', 10), 200),
    });
  }

  @Get('recent')
  async recent(@Req() req: any) {
    return this.repo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
      take: 20,
    });
  }

  @Post()
  async create(@Body() dto: CreateTimelineDto, @Req() req: any) {
    const entry = this.repo.create({
      empresa_id: req.user.empresa_id,
      entidad_tipo: dto.entidad_tipo,
      entidad_id: dto.entidad_id,
      accion: dto.accion,
      descripcion: dto.descripcion,
      cambios: dto.cambios || undefined,
      usuario: req.user.nombre || req.user.email,
      usuario_id: req.user.sub,
    });
    return this.repo.save(entry);
  }
}
