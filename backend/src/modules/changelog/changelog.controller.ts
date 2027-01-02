import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { Public } from '../../common/decorators/public.decorator';
import { DataSource } from 'typeorm';
import { ChangelogEntry } from './changelog.entity';
import { IsString, IsOptional, IsBoolean } from 'class-validator';

class CreateChangelogDto {
  @IsString() version: string;
  @IsString() titulo: string;
  @IsString() descripcion: string;
  @IsOptional() @IsString() tipo?: string;
  @IsOptional() @IsString() fecha?: string;
  @IsOptional() @IsBoolean() publicado?: boolean;
}

@ApiTags('Changelog')
@Controller('changelog')
export class ChangelogController {
  constructor(private readonly ds: DataSource) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'Listar cambios publicados (público)' })
  async list(@Query('limit') limit?: number) {
    const repo = this.ds.getRepository(ChangelogEntry);
    return repo.find({
      where: { publicado: true },
      order: { fecha: 'DESC' },
      take: limit || 20,
    });
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Crear entrada de changelog (super admin)' })
  async create(@Body() dto: CreateChangelogDto) {
    const repo = this.ds.getRepository(ChangelogEntry);
    const entry = repo.create({
      version: dto.version,
      titulo: dto.titulo,
      descripcion: dto.descripcion,
      tipo: dto.tipo || 'feature',
      fecha: dto.fecha ? new Date(dto.fecha) : new Date(),
      publicado: dto.publicado !== false,
    });
    return repo.save(entry);
  }

  @Put(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Actualizar entrada' })
  async update(@Param('id') id: number, @Body() dto: Partial<CreateChangelogDto>) {
    const repo = this.ds.getRepository(ChangelogEntry);
    await repo.update(id, dto as any);
    return repo.findOneBy({ id });
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Eliminar entrada' })
  async remove(@Param('id') id: number) {
    const repo = this.ds.getRepository(ChangelogEntry);
    await repo.delete(id);
    return { deleted: true };
  }
}
