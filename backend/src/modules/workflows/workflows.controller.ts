import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workflow, WorkflowLog } from './workflow.entity';
import { IsString, IsNotEmpty, IsArray, IsOptional, IsBoolean } from 'class-validator';

class CreateWorkflowDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsString()
  @IsNotEmpty()
  trigger_entidad: string;

  @IsString()
  @IsNotEmpty()
  trigger_evento: string;

  @IsArray()
  condiciones: any[];

  @IsArray()
  acciones: any[];
}

@Controller('workflows')
@UseGuards(JwtAuthGuard)
export class WorkflowsController {
  constructor(
    @InjectRepository(Workflow) private readonly wfRepo: Repository<Workflow>,
    @InjectRepository(WorkflowLog) private readonly logRepo: Repository<WorkflowLog>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    return this.wfRepo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { nombre: 'ASC' },
    });
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const wf = await this.wfRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!wf) throw new NotFoundException('Workflow no encontrado');
    return wf;
  }

  @Post()
  async create(@Body() dto: CreateWorkflowDto, @Req() req: any) {
    const wf = this.wfRepo.create({ empresa_id: req.user.empresa_id, ...dto });
    return this.wfRepo.save(wf);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateWorkflowDto> & { activo?: boolean }, @Req() req: any) {
    const wf = await this.wfRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!wf) throw new NotFoundException('Workflow no encontrado');
    Object.assign(wf, dto);
    return this.wfRepo.save(wf);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const wf = await this.wfRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!wf) throw new NotFoundException('Workflow no encontrado');
    await this.wfRepo.remove(wf);
    return { deleted: true };
  }

  @Get(':id/logs')
  async logs(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.logRepo.find({
      where: { workflow_id: id, empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
      take: 100,
    });
  }
}
