import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomDashboard } from './custom-dashboard.entity';
import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsArray } from 'class-validator';

class CreateDashboardDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsBoolean() es_compartido?: boolean;
  @IsOptional() @IsBoolean() es_default?: boolean;
  @IsOptional() @IsArray() layout?: any[];
}

@Controller('custom-dashboards')
@UseGuards(JwtAuthGuard)
export class CustomDashboardsController {
  constructor(
    @InjectRepository(CustomDashboard) private readonly repo: Repository<CustomDashboard>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.repo.find({
      where: [
        { empresa_id: req.user.empresa_id, usuario_id: req.user.sub },
        { empresa_id: req.user.empresa_id, es_compartido: true },
      ],
      order: { nombre: 'ASC' },
    });
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const dash = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!dash) throw new NotFoundException();
    return dash;
  }

  @Post()
  async create(@Body() dto: CreateDashboardDto, @Req() req: any) {
    return this.repo.save(this.repo.create({
      empresa_id: req.user.empresa_id,
      usuario_id: req.user.sub,
      ...dto,
    }));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateDashboardDto>, @Req() req: any) {
    const dash = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!dash) throw new NotFoundException();
    Object.assign(dash, dto);
    return this.repo.save(dash);
  }

  @Put(':id/layout')
  async updateLayout(@Param('id', ParseIntPipe) id: number, @Body() body: { layout: any[] }, @Req() req: any) {
    const dash = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!dash) throw new NotFoundException();
    dash.layout = body.layout;
    return this.repo.save(dash);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const dash = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id, usuario_id: req.user.sub } });
    if (!dash) throw new NotFoundException();
    await this.repo.remove(dash);
    return { deleted: true };
  }
}
