import { Controller, Get, Post, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IpWhitelist } from './ip-whitelist.entity';
import { IsString, IsNotEmpty, IsOptional, Matches } from 'class-validator';

class CreateIpDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/, { message: 'IP inválida' })
  ip_address: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}

@Controller('ip-whitelist')
@UseGuards(JwtAuthGuard)
export class IpWhitelistController {
  constructor(
    @InjectRepository(IpWhitelist)
    private readonly repo: Repository<IpWhitelist>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.repo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
    });
  }

  @Post()
  async create(@Body() dto: CreateIpDto, @Req() req: any) {
    const entry = this.repo.create({
      empresa_id: req.user.empresa_id,
      ip_address: dto.ip_address,
      descripcion: dto.descripcion,
      creado_por: req.user.nombre || req.user.email,
    });
    return this.repo.save(entry);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const entry = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!entry) throw new NotFoundException('IP no encontrada');
    await this.repo.remove(entry);
    return { deleted: true };
  }
}
