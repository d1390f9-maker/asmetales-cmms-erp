import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CostCenter, CostAllocation } from './cost-center.entity';
import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

class CreateCenterDto {
  @IsString() @IsNotEmpty() codigo: string;
  @IsString() @IsNotEmpty() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsNumber() padre_id?: number;
  @IsOptional() @IsNumber() presupuesto?: number;
}

class CreateAllocationDto {
  @IsNumber() centro_costo_id: number;
  @IsString() @IsNotEmpty() entidad_tipo: string;
  @IsNumber() entidad_id: number;
  @IsNumber() monto: number;
  @IsOptional() @IsString() concepto?: string;
  @IsString() @IsNotEmpty() fecha: string;
}

@Controller('cost-centers')
@UseGuards(JwtAuthGuard)
@RequiereModulo('contabilidad')
export class CostCentersController {
  constructor(
    @InjectRepository(CostCenter) private readonly centerRepo: Repository<CostCenter>,
    @InjectRepository(CostAllocation) private readonly allocRepo: Repository<CostAllocation>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.centerRepo.find({ where: { empresa_id: req.user.empresa_id }, order: { codigo: 'ASC' } });
  }

  @Post()
  async create(@Body() dto: CreateCenterDto, @Req() req: any) {
    return this.centerRepo.save(this.centerRepo.create({ empresa_id: req.user.empresa_id, ...dto }));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateCenterDto> & { activo?: boolean }, @Req() req: any) {
    const center = await this.centerRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!center) throw new NotFoundException();
    Object.assign(center, dto);
    return this.centerRepo.save(center);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const center = await this.centerRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!center) throw new NotFoundException();
    await this.centerRepo.remove(center);
    return { deleted: true };
  }

  @Get(':id/allocations')
  async allocations(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.allocRepo.find({
      where: { centro_costo_id: id, empresa_id: req.user.empresa_id },
      order: { fecha: 'DESC' },
    });
  }

  @Post('allocations')
  async allocate(@Body() dto: CreateAllocationDto, @Req() req: any) {
    const alloc = await this.allocRepo.save(this.allocRepo.create({ empresa_id: req.user.empresa_id, ...dto }));
    const center = await this.centerRepo.findOne({ where: { id: dto.centro_costo_id, empresa_id: req.user.empresa_id } });
    if (center) {
      center.ejecutado = Number(center.ejecutado) + dto.monto;
      await this.centerRepo.save(center);
    }
    return alloc;
  }

  @Get('summary')
  async summary(@Req() req: any) {
    const centers = await this.centerRepo.find({ where: { empresa_id: req.user.empresa_id, activo: true } });
    const totalPresupuesto = centers.reduce((s, c) => s + Number(c.presupuesto), 0);
    const totalEjecutado = centers.reduce((s, c) => s + Number(c.ejecutado), 0);
    return {
      total_centros: centers.length,
      total_presupuesto: totalPresupuesto,
      total_ejecutado: totalEjecutado,
      porcentaje_ejecucion: totalPresupuesto ? Math.round((totalEjecutado / totalPresupuesto) * 100) : 0,
      centros: centers.map(c => ({
        ...c,
        porcentaje: Number(c.presupuesto) ? Math.round((Number(c.ejecutado) / Number(c.presupuesto)) * 100) : 0,
      })),
    };
  }
}
