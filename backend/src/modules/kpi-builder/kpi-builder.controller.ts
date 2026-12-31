import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KpiDefinition, KpiSnapshot } from './kpi.entity';
import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

class CreateKpiDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsString() @IsNotEmpty() modulo: string;
  @IsString() @IsNotEmpty() metrica: string;
  @IsString() @IsNotEmpty() agregacion: string;
  @IsOptional() @IsNumber() meta?: number;
  @IsOptional() @IsString() color?: string;
  @IsOptional() @IsString() unidad?: string;
}

@Controller('kpis')
@UseGuards(JwtAuthGuard)
export class KpiBuilderController {
  constructor(
    @InjectRepository(KpiDefinition) private readonly kpiRepo: Repository<KpiDefinition>,
    @InjectRepository(KpiSnapshot) private readonly snapRepo: Repository<KpiSnapshot>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.kpiRepo.find({ where: { empresa_id: req.user.empresa_id }, order: { nombre: 'ASC' } });
  }

  @Post()
  async create(@Body() dto: CreateKpiDto, @Req() req: any) {
    return this.kpiRepo.save(this.kpiRepo.create({ empresa_id: req.user.empresa_id, ...dto }));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateKpiDto> & { activo?: boolean }, @Req() req: any) {
    const kpi = await this.kpiRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!kpi) throw new NotFoundException();
    Object.assign(kpi, dto);
    return this.kpiRepo.save(kpi);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const kpi = await this.kpiRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!kpi) throw new NotFoundException();
    await this.kpiRepo.remove(kpi);
    return { deleted: true };
  }

  @Get(':id/snapshots')
  async snapshots(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.snapRepo.find({
      where: { kpi_id: id, empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
      take: 60,
    });
  }

  @Post(':id/snapshots')
  async addSnapshot(@Param('id', ParseIntPipe) id: number, @Body() body: { valor: number; periodo: string }, @Req() req: any) {
    return this.snapRepo.save(this.snapRepo.create({
      empresa_id: req.user.empresa_id,
      kpi_id: id,
      valor: body.valor,
      periodo: body.periodo,
    }));
  }

  @Get('dashboard')
  async dashboard(@Req() req: any) {
    const kpis = await this.kpiRepo.find({ where: { empresa_id: req.user.empresa_id, activo: true } });
    const result = [];
    for (const kpi of kpis) {
      const latest = await this.snapRepo.findOne({
        where: { kpi_id: kpi.id, empresa_id: req.user.empresa_id },
        order: { created_at: 'DESC' },
      });
      result.push({
        ...kpi,
        valor_actual: latest?.valor || 0,
        ultimo_periodo: latest?.periodo || null,
        cumplimiento: kpi.meta ? Math.round(((latest?.valor || 0) / Number(kpi.meta)) * 100) : null,
      });
    }
    return result;
  }
}
