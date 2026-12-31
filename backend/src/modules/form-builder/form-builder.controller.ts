import { Controller, Get, Post, Put, Delete, Param, Body, Req, Query, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FormDefinition, FormSubmission } from './form-definition.entity';
import { IsString, IsNotEmpty, IsArray, IsOptional, IsNumber, IsBoolean } from 'class-validator';

class CreateFormDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsString()
  @IsNotEmpty()
  modulo: string;

  @IsArray()
  campos: any[];
}

class SubmitFormDto {
  @IsNumber()
  form_id: number;

  datos: Record<string, any>;

  @IsOptional()
  @IsString()
  entidad_tipo?: string;

  @IsOptional()
  @IsNumber()
  entidad_id?: number;
}

@Controller('forms')
@UseGuards(JwtAuthGuard)
export class FormBuilderController {
  constructor(
    @InjectRepository(FormDefinition) private readonly formRepo: Repository<FormDefinition>,
    @InjectRepository(FormSubmission) private readonly subRepo: Repository<FormSubmission>,
  ) {}

  @Get()
  async list(@Req() req: any, @Query('modulo') modulo?: string) {
    const where: any = { empresa_id: req.user.empresa_id };
    if (modulo) where.modulo = modulo;
    return this.formRepo.find({ where, order: { nombre: 'ASC' } });
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const form = await this.formRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!form) throw new NotFoundException('Formulario no encontrado');
    return form;
  }

  @Post()
  async create(@Body() dto: CreateFormDto, @Req() req: any) {
    const form = this.formRepo.create({ empresa_id: req.user.empresa_id, ...dto });
    return this.formRepo.save(form);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateFormDto> & { activo?: boolean }, @Req() req: any) {
    const form = await this.formRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!form) throw new NotFoundException('Formulario no encontrado');
    Object.assign(form, dto);
    return this.formRepo.save(form);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const form = await this.formRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!form) throw new NotFoundException('Formulario no encontrado');
    await this.formRepo.remove(form);
    return { deleted: true };
  }

  @Get(':id/submissions')
  async submissions(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.subRepo.find({
      where: { form_id: id, empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
    });
  }

  @Post('submit')
  async submit(@Body() dto: SubmitFormDto, @Req() req: any) {
    const sub = this.subRepo.create({
      empresa_id: req.user.empresa_id,
      form_id: dto.form_id,
      datos: dto.datos,
      entidad_tipo: dto.entidad_tipo,
      entidad_id: dto.entidad_id,
      enviado_por: req.user.nombre || req.user.email,
    });
    return this.subRepo.save(sub);
  }
}
