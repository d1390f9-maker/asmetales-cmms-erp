import { Controller, Get, Post, Put, Delete, Param, Body, Query, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { CalendarEvent } from './calendar-event.entity';
import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsDateString } from 'class-validator';

class CreateEventDto {
  @IsString() @IsNotEmpty() titulo: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsString() @IsNotEmpty() tipo: string;
  @IsDateString() inicio: string;
  @IsDateString() fin: string;
  @IsOptional() @IsBoolean() todo_el_dia?: boolean;
  @IsOptional() @IsString() entidad_tipo?: string;
  @IsOptional() entidad_id?: number;
  @IsOptional() responsable_id?: number;
  @IsOptional() @IsString() color?: string;
  @IsOptional() @IsString() recurrencia?: string;
}

@Controller('calendar')
@UseGuards(JwtAuthGuard)
export class CalendarController {
  constructor(
    @InjectRepository(CalendarEvent) private readonly repo: Repository<CalendarEvent>,
  ) {}

  @Get()
  async list(@Req() req: any, @Query('from') from?: string, @Query('to') to?: string) {
    const where: any = { empresa_id: req.user.empresa_id };
    if (from && to) {
      where.inicio = Between(new Date(from), new Date(to));
    }
    return this.repo.find({ where, order: { inicio: 'ASC' } });
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const ev = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!ev) throw new NotFoundException();
    return ev;
  }

  @Post()
  async create(@Body() dto: CreateEventDto, @Req() req: any) {
    return this.repo.save(this.repo.create({ empresa_id: req.user.empresa_id, ...dto }));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateEventDto> & { completado?: boolean }, @Req() req: any) {
    const ev = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!ev) throw new NotFoundException();
    Object.assign(ev, dto);
    return this.repo.save(ev);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const ev = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!ev) throw new NotFoundException();
    await this.repo.remove(ev);
    return { deleted: true };
  }
}
