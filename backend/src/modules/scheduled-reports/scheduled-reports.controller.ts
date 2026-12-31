import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ScheduledReport } from './scheduled-report.entity';
import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsEmail } from 'class-validator';

class CreateScheduledReportDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  modulo: string;

  @IsString()
  formato: string;

  @IsOptional()
  filtros?: Record<string, any>;

  @IsString()
  frecuencia: string;

  @IsOptional()
  @IsString()
  email_destino?: string;
}

@Controller('scheduled-reports')
@UseGuards(JwtAuthGuard)
export class ScheduledReportsController {
  constructor(
    @InjectRepository(ScheduledReport)
    private readonly repo: Repository<ScheduledReport>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.repo.find({
      where: { empresa_id: req.user.empresa_id, usuario_id: req.user.sub },
      order: { created_at: 'DESC' },
    });
  }

  @Post()
  async create(@Body() dto: CreateScheduledReportDto, @Req() req: any) {
    const report = this.repo.create({
      empresa_id: req.user.empresa_id,
      usuario_id: req.user.sub,
      nombre: dto.nombre,
      modulo: dto.modulo,
      formato: dto.formato || 'csv',
      filtros: dto.filtros,
      frecuencia: dto.frecuencia,
      email_destino: dto.email_destino,
      proxima_ejecucion: this.calcNextRun(dto.frecuencia),
    });
    return this.repo.save(report);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateScheduledReportDto> & { activo?: boolean }, @Req() req: any) {
    const report = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id, usuario_id: req.user.sub } });
    if (!report) throw new NotFoundException('Reporte no encontrado');
    if (dto.nombre) report.nombre = dto.nombre;
    if (dto.modulo) report.modulo = dto.modulo;
    if (dto.formato) report.formato = dto.formato;
    if (dto.filtros) report.filtros = dto.filtros;
    if (dto.frecuencia) {
      report.frecuencia = dto.frecuencia;
      report.proxima_ejecucion = this.calcNextRun(dto.frecuencia);
    }
    if (dto.email_destino !== undefined) report.email_destino = dto.email_destino;
    if (dto.activo !== undefined) report.activo = dto.activo;
    return this.repo.save(report);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const report = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id, usuario_id: req.user.sub } });
    if (!report) throw new NotFoundException('Reporte no encontrado');
    await this.repo.remove(report);
    return { deleted: true };
  }

  private calcNextRun(freq: string): Date {
    const now = new Date();
    switch (freq) {
      case 'diario': return new Date(now.getTime() + 24 * 60 * 60 * 1000);
      case 'semanal': return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      case 'quincenal': return new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000);
      case 'mensual': return new Date(now.getFullYear(), now.getMonth() + 1, 1);
      default: return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    }
  }
}
