import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { BackupsService } from './backups.service';

@ApiTags('Backups')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('backups')
export class BackupsController {
  constructor(private readonly service: BackupsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar backups' })
  @ApiQuery({ name: 'estado', required: false })
  @ApiQuery({ name: 'limite', required: false })
  findAll(@Query('estado') estado?: string, @Query('limite') limite?: number) {
    return this.service.findAll({ estado, limite });
  }

  @Get('stats')
  @ApiOperation({ summary: 'Estadísticas de backups' })
  getStats() {
    return this.service.getStats();
  }

  @Post('ejecutar')
  @ApiOperation({ summary: 'Ejecutar backup manual' })
  ejecutar(@Body() body: { tipo?: string }) {
    return this.service.ejecutarBackup(body?.tipo || 'completo');
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar backup' })
  eliminar(@Param('id') id: number) {
    return this.service.eliminarBackup(id);
  }

  @Get('config')
  @ApiOperation({ summary: 'Obtener configuración de backups' })
  getConfig() {
    return this.service.getConfig();
  }

  @Put('config')
  @ApiOperation({ summary: 'Actualizar configuración de backups' })
  updateConfig(@Body() data: any) {
    return this.service.updateConfig(data);
  }
}
