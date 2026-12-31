import { Controller, Get, Post, Delete, Body, Param, Req, UseGuards, ParseIntPipe, Query, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tag, EntityTag } from './tag.entity';
import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

class CreateTagDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsOptional()
  @IsString()
  color?: string;
}

class AssignTagDto {
  @IsNumber()
  tag_id: number;

  @IsString()
  @IsNotEmpty()
  entidad_tipo: string;

  @IsNumber()
  entidad_id: number;
}

@Controller('tags')
@UseGuards(JwtAuthGuard)
export class TagsController {
  constructor(
    @InjectRepository(Tag) private readonly tagRepo: Repository<Tag>,
    @InjectRepository(EntityTag) private readonly entityTagRepo: Repository<EntityTag>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.tagRepo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { nombre: 'ASC' },
    });
  }

  @Post()
  async create(@Body() dto: CreateTagDto, @Req() req: any) {
    const tag = this.tagRepo.create({
      empresa_id: req.user.empresa_id,
      nombre: dto.nombre,
      color: dto.color || '#6366f1',
    });
    return this.tagRepo.save(tag);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const tag = await this.tagRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!tag) throw new NotFoundException('Tag no encontrado');
    await this.entityTagRepo.delete({ tag_id: id, empresa_id: req.user.empresa_id });
    await this.tagRepo.remove(tag);
    return { deleted: true };
  }

  @Get('entity')
  async entityTags(@Query('tipo') tipo: string, @Query('id') id: string, @Req() req: any) {
    return this.entityTagRepo.find({
      where: { empresa_id: req.user.empresa_id, entidad_tipo: tipo, entidad_id: parseInt(id) },
    });
  }

  @Post('assign')
  async assign(@Body() dto: AssignTagDto, @Req() req: any) {
    const existing = await this.entityTagRepo.findOne({
      where: { empresa_id: req.user.empresa_id, tag_id: dto.tag_id, entidad_tipo: dto.entidad_tipo, entidad_id: dto.entidad_id },
    });
    if (existing) return existing;
    const et = this.entityTagRepo.create({ empresa_id: req.user.empresa_id, ...dto });
    return this.entityTagRepo.save(et);
  }

  @Post('unassign')
  async unassign(@Body() dto: AssignTagDto, @Req() req: any) {
    await this.entityTagRepo.delete({
      empresa_id: req.user.empresa_id,
      tag_id: dto.tag_id,
      entidad_tipo: dto.entidad_tipo,
      entidad_id: dto.entidad_id,
    });
    return { deleted: true };
  }
}
