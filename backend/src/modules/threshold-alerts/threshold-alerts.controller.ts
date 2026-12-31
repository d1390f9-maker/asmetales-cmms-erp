import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ThresholdAlert, ThresholdAlertHistory } from './threshold-alert.entity';
import { IsString, IsNotEmpty, IsNumber, IsOptional, IsArray } from 'class-validator';

class CreateAlertDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  metrica: string;

  @IsString()
  @IsNotEmpty()
  operador: string;

  @IsNumber()
  valor_umbral: number;

  @IsOptional()
  @IsString()
  severidad?: string;

  @IsOptional()
  @IsArray()
  notificar_a?: string[];
}

@Controller('threshold-alerts')
@UseGuards(JwtAuthGuard)
export class ThresholdAlertsController {
  constructor(
    @InjectRepository(ThresholdAlert) private readonly alertRepo: Repository<ThresholdAlert>,
    @InjectRepository(ThresholdAlertHistory) private readonly histRepo: Repository<ThresholdAlertHistory>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.alertRepo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { nombre: 'ASC' },
    });
  }

  @Post()
  async create(@Body() dto: CreateAlertDto, @Req() req: any) {
    const alert = this.alertRepo.create({
      empresa_id: req.user.empresa_id,
      ...dto,
      severidad: dto.severidad || 'media',
    });
    return this.alertRepo.save(alert);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateAlertDto> & { activa?: boolean }, @Req() req: any) {
    const alert = await this.alertRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!alert) throw new NotFoundException('Alerta no encontrada');
    Object.assign(alert, dto);
    return this.alertRepo.save(alert);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const alert = await this.alertRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!alert) throw new NotFoundException('Alerta no encontrada');
    await this.alertRepo.remove(alert);
    return { deleted: true };
  }

  @Get(':id/history')
  async history(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.histRepo.find({
      where: { alert_id: id, empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
      take: 50,
    });
  }

  @Get('dashboard')
  async dashboard(@Req() req: any) {
    const alerts = await this.alertRepo.find({
      where: { empresa_id: req.user.empresa_id, activa: true },
    });

    const recent = await this.histRepo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
      take: 20,
    });

    return {
      total_activas: alerts.length,
      criticas: alerts.filter(a => a.severidad === 'critica').length,
      disparadas_hoy: recent.filter(r => {
        const today = new Date();
        const d = new Date(r.created_at);
        return d.toDateString() === today.toDateString();
      }).length,
      historial_reciente: recent,
    };
  }
}
