import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DataRetentionPolicy } from './data-retention.entity';
import { IsString, IsNotEmpty, IsNumber, IsOptional, IsBoolean } from 'class-validator';

class CreatePolicyDto {
  @IsString()
  @IsNotEmpty()
  entidad: string;

  @IsNumber()
  dias_retencion: number;

  @IsOptional()
  @IsBoolean()
  auto_eliminar?: boolean;

  @IsOptional()
  @IsBoolean()
  archivar_antes?: boolean;
}

@Controller('data-retention')
@UseGuards(JwtAuthGuard)
export class DataRetentionController {
  constructor(
    @InjectRepository(DataRetentionPolicy)
    private readonly repo: Repository<DataRetentionPolicy>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.repo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { entidad: 'ASC' },
    });
  }

  @Post()
  async create(@Body() dto: CreatePolicyDto, @Req() req: any) {
    const policy = this.repo.create({
      empresa_id: req.user.empresa_id,
      entidad: dto.entidad,
      dias_retencion: dto.dias_retencion,
      auto_eliminar: dto.auto_eliminar || false,
      archivar_antes: dto.archivar_antes || false,
    });
    return this.repo.save(policy);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreatePolicyDto> & { activa?: boolean }, @Req() req: any) {
    const policy = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!policy) throw new NotFoundException('Política no encontrada');
    Object.assign(policy, dto);
    return this.repo.save(policy);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const policy = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!policy) throw new NotFoundException('Política no encontrada');
    await this.repo.remove(policy);
    return { deleted: true };
  }
}
