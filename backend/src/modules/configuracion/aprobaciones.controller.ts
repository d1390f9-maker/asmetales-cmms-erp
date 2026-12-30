import {
  Controller, Get, Post, Put, Body, Param, Query, UseGuards, Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AprobacionesService } from './aprobaciones.service';

@ApiTags('Aprobaciones')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('aprobaciones')
export class AprobacionesController {
  constructor(private readonly service: AprobacionesService) {}

  @Get('flujos')
  @ApiOperation({ summary: 'Listar flujos de aprobación de la empresa' })
  findFlujos(@Request() req: any) {
    return this.service.findFlujos(req.user.empresa_id);
  }

  @Get('flujos/:entidad')
  @ApiOperation({ summary: 'Obtener flujo de aprobación para una entidad' })
  getFlujo(@Request() req: any, @Param('entidad') entidad: string) {
    return this.service.getFlujo(req.user.empresa_id, entidad);
  }

  @Put('flujos/:entidad')
  @ApiOperation({ summary: 'Crear o actualizar flujo de aprobación' })
  upsertFlujo(@Request() req: any, @Param('entidad') entidad: string, @Body() body: any) {
    return this.service.upsertFlujo(req.user.empresa_id, entidad, body);
  }

  @Post('solicitar')
  @ApiOperation({ summary: 'Crear solicitud de aprobación' })
  crearSolicitud(@Request() req: any, @Body() body: { entidad: string; entidad_id: string; monto?: number }) {
    return this.service.crearSolicitud(req.user.empresa_id, body.entidad, body.entidad_id, req.user.id, body.monto);
  }

  @Post(':id/aprobar')
  @ApiOperation({ summary: 'Aprobar solicitud' })
  aprobar(@Request() req: any, @Param('id') id: string, @Body() body: { comentario?: string }) {
    return this.service.aprobar(req.user.empresa_id, id, req.user.id, body.comentario);
  }

  @Post(':id/rechazar')
  @ApiOperation({ summary: 'Rechazar solicitud' })
  rechazar(@Request() req: any, @Param('id') id: string, @Body() body: { comentario?: string }) {
    return this.service.rechazar(req.user.empresa_id, id, req.user.id, body.comentario);
  }

  @Get('solicitudes')
  @ApiOperation({ summary: 'Listar solicitudes de aprobación' })
  findSolicitudes(@Request() req: any, @Query('entidad') entidad?: string, @Query('estado') estado?: string) {
    return this.service.findSolicitudes(req.user.empresa_id, entidad, estado);
  }

  @Get('solicitudes/:id')
  @ApiOperation({ summary: 'Detalle de solicitud de aprobación' })
  findSolicitud(@Request() req: any, @Param('id') id: string) {
    return this.service.findSolicitud(req.user.empresa_id, id);
  }
}
