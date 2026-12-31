import { Controller, Get, Post, Put, Delete, Param, Body, Query, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SavedFilter } from './saved-filter.entity';
import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';

class CreateFilterDto {
  @IsString()
  @IsNotEmpty()
  modulo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  filtros: Record<string, any>;

  @IsOptional()
  @IsBoolean()
  es_default?: boolean;

  @IsOptional()
  @IsBoolean()
  compartido?: boolean;
}

@Controller('saved-filters')
@UseGuards(JwtAuthGuard)
export class SavedFiltersController {
  constructor(
    @InjectRepository(SavedFilter)
    private readonly repo: Repository<SavedFilter>,
  ) {}

  @Get()
  async list(@Req() req: any, @Query('modulo') modulo?: string) {
    const qb = this.repo.createQueryBuilder('sf')
      .where('sf.empresa_id = :eid', { eid: req.user.empresa_id })
      .andWhere('(sf.usuario_id = :uid OR sf.compartido = true)', { uid: req.user.sub });
    if (modulo) qb.andWhere('sf.modulo = :modulo', { modulo });
    qb.orderBy('sf.es_default', 'DESC').addOrderBy('sf.nombre', 'ASC');
    return qb.getMany();
  }

  @Post()
  async create(@Body() dto: CreateFilterDto, @Req() req: any) {
    if (dto.es_default) {
      await this.repo.update(
        { empresa_id: req.user.empresa_id, usuario_id: req.user.sub, modulo: dto.modulo },
        { es_default: false },
      );
    }
    const filter = this.repo.create({
      empresa_id: req.user.empresa_id,
      usuario_id: req.user.sub,
      modulo: dto.modulo,
      nombre: dto.nombre,
      filtros: dto.filtros,
      es_default: dto.es_default || false,
      compartido: dto.compartido || false,
    });
    return this.repo.save(filter);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateFilterDto>, @Req() req: any) {
    const filter = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id, usuario_id: req.user.sub } });
    if (!filter) throw new NotFoundException('Filtro no encontrado');
    if (dto.es_default) {
      await this.repo.update(
        { empresa_id: req.user.empresa_id, usuario_id: req.user.sub, modulo: filter.modulo },
        { es_default: false },
      );
    }
    Object.assign(filter, dto);
    return this.repo.save(filter);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const filter = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id, usuario_id: req.user.sub } });
    if (!filter) throw new NotFoundException('Filtro no encontrado');
    await this.repo.remove(filter);
    return { deleted: true };
  }
}
