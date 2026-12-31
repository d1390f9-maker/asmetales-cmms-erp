import { Controller, Get, Post, Put, Delete, Param, Body, Query, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocTemplate } from './doc-template.entity';
import { IsString, IsNotEmpty, IsOptional, IsArray, IsBoolean } from 'class-validator';

class CreateTemplateDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsString() @IsNotEmpty() tipo: string;
  @IsString() @IsNotEmpty() modulo: string;
  @IsString() @IsNotEmpty() contenido_html: string;
  @IsOptional() @IsArray() variables?: any[];
  @IsOptional() @IsBoolean() es_default?: boolean;
}

@Controller('doc-templates')
@UseGuards(JwtAuthGuard)
export class DocTemplatesController {
  constructor(
    @InjectRepository(DocTemplate) private readonly repo: Repository<DocTemplate>,
  ) {}

  @Get()
  async list(@Req() req: any, @Query('modulo') modulo?: string) {
    const where: any = { empresa_id: req.user.empresa_id };
    if (modulo) where.modulo = modulo;
    return this.repo.find({ where, order: { nombre: 'ASC' } });
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const tpl = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!tpl) throw new NotFoundException();
    return tpl;
  }

  @Post()
  async create(@Body() dto: CreateTemplateDto, @Req() req: any) {
    return this.repo.save(this.repo.create({ empresa_id: req.user.empresa_id, ...dto }));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateTemplateDto> & { activo?: boolean }, @Req() req: any) {
    const tpl = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!tpl) throw new NotFoundException();
    Object.assign(tpl, dto);
    return this.repo.save(tpl);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const tpl = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!tpl) throw new NotFoundException();
    await this.repo.remove(tpl);
    return { deleted: true };
  }

  @Post(':id/render')
  async render(@Param('id', ParseIntPipe) id: number, @Body() body: { datos: Record<string, any> }, @Req() req: any) {
    const tpl = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!tpl) throw new NotFoundException();
    let html = tpl.contenido_html;
    for (const [key, value] of Object.entries(body.datos || {})) {
      html = html.replace(new RegExp(`{{${key}}}`, 'g'), String(value));
    }
    return { html, nombre: tpl.nombre };
  }
}
