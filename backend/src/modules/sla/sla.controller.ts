import { Controller, Get, Post, Put, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SlaDefinition, SlaIncident } from './sla.entity';
import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

class CreateSlaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsOptional()
  @IsString()
  tipo_servicio?: string;

  @IsOptional()
  @IsNumber()
  cliente_id?: number;

  @IsNumber()
  tiempo_respuesta_horas: number;

  @IsNumber()
  tiempo_resolucion_horas: number;

  @IsOptional()
  @IsNumber()
  objetivo_cumplimiento?: number;
}

@Controller('sla')
@UseGuards(JwtAuthGuard)
@RequiereModulo('sla')
export class SlaController {
  constructor(
    @InjectRepository(SlaDefinition) private readonly slaRepo: Repository<SlaDefinition>,
    @InjectRepository(SlaIncident) private readonly incidentRepo: Repository<SlaIncident>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.slaRepo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { nombre: 'ASC' },
    });
  }

  @Post()
  async create(@Body() dto: CreateSlaDto, @Req() req: any) {
    const sla = this.slaRepo.create({ empresa_id: req.user.empresa_id, ...dto });
    return this.slaRepo.save(sla);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateSlaDto>, @Req() req: any) {
    const sla = await this.slaRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!sla) throw new NotFoundException('SLA no encontrado');
    Object.assign(sla, dto);
    return this.slaRepo.save(sla);
  }

  @Get('incidents')
  async incidents(@Req() req: any) {
    return this.incidentRepo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
      take: 100,
    });
  }

  @Get('dashboard')
  async dashboard(@Req() req: any) {
    const empresaId = req.user.empresa_id;
    const slas = await this.slaRepo.find({ where: { empresa_id: empresaId, estado: 'activo' } });
    const incidents = await this.incidentRepo.find({ where: { empresa_id: empresaId } });

    const summary = slas.map(sla => {
      const slaIncidents = incidents.filter(i => i.sla_id === sla.id);
      const total = slaIncidents.length;
      const respEnSla = slaIncidents.filter(i => i.respuesta_en_sla).length;
      const resEnSla = slaIncidents.filter(i => i.resolucion_en_sla).length;
      return {
        sla_id: sla.id,
        nombre: sla.nombre,
        objetivo: sla.objetivo_cumplimiento,
        total_incidentes: total,
        cumplimiento_respuesta: total > 0 ? Math.round((respEnSla / total) * 100) : 100,
        cumplimiento_resolucion: total > 0 ? Math.round((resEnSla / total) * 100) : 100,
      };
    });

    return { slas: summary, total_activos: slas.length };
  }
}
