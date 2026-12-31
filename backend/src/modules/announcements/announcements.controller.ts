import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, IsNull, MoreThanOrEqual } from 'typeorm';
import { Announcement } from './announcement.entity';
import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';

class CreateAnnouncementDto {
  @IsString() @IsNotEmpty() titulo: string;
  @IsString() @IsNotEmpty() contenido: string;
  @IsOptional() @IsString() tipo?: string;
  @IsOptional() @IsBoolean() es_global?: boolean;
  @IsOptional() expira?: Date;
}

@Controller('announcements')
@UseGuards(JwtAuthGuard)
export class AnnouncementsController {
  constructor(
    @InjectRepository(Announcement) private readonly repo: Repository<Announcement>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.repo.find({
      where: [
        { empresa_id: req.user.empresa_id, estado: 'activo' },
        { es_global: true, estado: 'activo' },
      ],
      order: { created_at: 'DESC' },
    });
  }

  @Get('active')
  async active(@Req() req: any) {
    const now = new Date();
    const all = await this.repo.find({
      where: [
        { empresa_id: req.user.empresa_id, estado: 'activo' },
        { es_global: true, estado: 'activo' },
      ],
      order: { created_at: 'DESC' },
    });
    return all.filter(a => !a.expira || new Date(a.expira) > now);
  }

  @Post()
  async create(@Body() dto: CreateAnnouncementDto, @Req() req: any) {
    return this.repo.save(this.repo.create({
      empresa_id: dto.es_global ? undefined : req.user.empresa_id,
      autor: req.user.nombre || req.user.email,
      ...dto,
    }));
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateAnnouncementDto> & { estado?: string }, @Req() req: any) {
    const ann = await this.repo.findOne({ where: { id } });
    if (!ann) throw new NotFoundException();
    Object.assign(ann, dto);
    return this.repo.save(ann);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const ann = await this.repo.findOne({ where: { id } });
    if (!ann) throw new NotFoundException();
    await this.repo.remove(ann);
    return { deleted: true };
  }
}
