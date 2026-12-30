import { Controller, Get, Post, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { NotificacionesService } from './notificaciones.service';
import { CreateNotificacionDto, UpsertAlertaConfigDto } from './notificaciones.dto';

@ApiTags('Notificaciones')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('notificaciones')
export class NotificacionesController {
  constructor(private readonly service: NotificacionesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar notificaciones' })
  @ApiQuery({ name: 'tipo', required: false })
  @ApiQuery({ name: 'leida', required: false })
  @ApiQuery({ name: 'limite', required: false })
  findAll(
    @CurrentUser('empresa_id') eid: string,
    @Query('tipo') tipo?: string,
    @Query('leida') leida?: string,
    @Query('limite') limite?: number,
  ) {
    return this.service.findAll(eid, { tipo, leida, limite });
  }

  @Get('no-leidas')
  @ApiOperation({ summary: 'Obtener notificaciones no leídas' })
  getNoLeidas(@CurrentUser('empresa_id') eid: string, @CurrentUser('sub') uid: number) {
    return this.service.getNoLeidas(eid, uid);
  }

  @Post()
  @ApiOperation({ summary: 'Crear notificación manual' })
  create(@Body() dto: CreateNotificacionDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.crearNotificacion({ ...dto, empresa_id: eid });
  }

  @Put(':id/leer')
  @ApiOperation({ summary: 'Marcar notificación como leída' })
  marcarLeida(@Param('id') id: number, @CurrentUser('empresa_id') eid: string) {
    return this.service.marcarLeida(id, eid);
  }

  @Put('leer-todas')
  @ApiOperation({ summary: 'Marcar todas como leídas' })
  marcarTodasLeidas(@CurrentUser('empresa_id') eid: string, @CurrentUser('sub') uid: number) {
    return this.service.marcarTodasLeidas(eid, uid);
  }

  @Get('alertas-config')
  @ApiOperation({ summary: 'Obtener configuración de alertas' })
  getAlertasConfig(@CurrentUser('empresa_id') eid: string) {
    return this.service.getAlertasConfig(eid);
  }

  @Post('alertas-config')
  @ApiOperation({ summary: 'Configurar alerta' })
  upsertAlerta(@Body() dto: UpsertAlertaConfigDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.upsertAlertaConfig(eid, dto);
  }

  @Post('ejecutar-verificacion')
  @ApiOperation({ summary: 'Ejecutar verificación manual de alertas (PM, facturas, inventario, OTs)' })
  async ejecutarVerificacion() {
    await Promise.allSettled([
      this.service.verificarAlertasPM(),
      this.service.verificarFacturasVencer(),
      this.service.verificarInventarioBajo(),
      this.service.verificarOTPendientes(),
    ]);
    return { ejecutado: true, timestamp: new Date() };
  }
}
