import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { ProyectosService } from './proyectos.service';
import { CreateProyectoDto, CreateTareaDto, UpdateAvanceDto } from './dto/create-proyecto.dto';

@UseInterceptors(AuditInterceptor)
@Auditar('proyecto')
@RequiereModulo('proyectos')
@Controller('proyectos')
@UseGuards(JwtAuthGuard)
export class ProyectosController {
  constructor(private readonly service: ProyectosService) {}

  @Get()
  findAll(@Req() req: any) { return this.service.findAll(req.user.empresa_id); }

  @Get('resumen')
  resumen(@Req() req: any) { return this.service.resumen(req.user.empresa_id); }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) { return this.service.findOneDetalle(id, req.user.empresa_id); }

  @Post()
  create(@Body() dto: CreateProyectoDto, @Req() req: any) { return this.service.create(req.user.empresa_id, dto); }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateProyectoDto>, @Req() req: any) {
    return this.service.update(id, req.user.empresa_id, dto);
  }

  @Put(':id/avance')
  updateAvance(@Param('id') id: string, @Body() dto: UpdateAvanceDto, @Req() req: any) {
    return this.service.updateAvance(id, req.user.empresa_id, dto.avance);
  }

  @Post(':id/tareas')
  createTarea(@Param('id') id: string, @Body() dto: CreateTareaDto, @Req() req: any) {
    return this.service.createTarea(id, req.user.empresa_id, dto);
  }

  @Put('tareas/:tareaId')
  updateTarea(@Param('tareaId') tareaId: string, @Body() dto: Partial<CreateTareaDto>, @Req() req: any) {
    return this.service.updateTarea(tareaId, req.user.empresa_id, dto);
  }

  @Delete('tareas/:tareaId')
  deleteTarea(@Param('tareaId') tareaId: string, @Req() req: any) {
    return this.service.deleteTarea(tareaId, req.user.empresa_id);
  }
}
