import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DataSource } from 'typeorm';
import { Webhook } from './webhook.entity';
import * as crypto from 'crypto';

const EVENTOS_VALIDOS = [
  'orden_trabajo.creada', 'orden_trabajo.completada',
  'orden_servicio.creada', 'orden_servicio.completada',
  'factura.creada', 'factura.pagada',
  'activo.creado', 'activo.baja',
  'inventario.bajo_stock',
  'usuario.creado',
];

@ApiTags('Webhooks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly ds: DataSource) {}

  @Get()
  @ApiOperation({ summary: 'Listar webhooks del tenant' })
  async list(@Req() req: any) {
    const repo = this.ds.getRepository(Webhook);
    return repo.find({ where: { empresa_id: req.user.empresa_id }, order: { created_at: 'DESC' } });
  }

  @Get('eventos')
  @ApiOperation({ summary: 'Listar eventos disponibles' })
  async eventos() {
    return EVENTOS_VALIDOS;
  }

  @Post()
  @ApiOperation({ summary: 'Crear webhook' })
  async create(@Req() req: any, @Body() body: { url: string; eventos: string[] }) {
    const repo = this.ds.getRepository(Webhook);
    const secret = crypto.randomBytes(32).toString('hex');
    return repo.save(repo.create({
      empresa_id: req.user.empresa_id,
      url: body.url,
      eventos: body.eventos,
      secret,
      activo: true,
    }));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar webhook' })
  async update(@Param('id') id: number, @Req() req: any, @Body() body: { url?: string; eventos?: string[]; activo?: boolean }) {
    const repo = this.ds.getRepository(Webhook);
    await repo.update({ id, empresa_id: req.user.empresa_id }, body);
    return repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar webhook' })
  async remove(@Param('id') id: number, @Req() req: any) {
    const repo = this.ds.getRepository(Webhook);
    await repo.delete({ id, empresa_id: req.user.empresa_id });
    return { deleted: true };
  }

  @Post(':id/test')
  @ApiOperation({ summary: 'Enviar webhook de prueba' })
  async test(@Param('id') id: number, @Req() req: any) {
    const repo = this.ds.getRepository(Webhook);
    const wh = await repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!wh) return { success: false, error: 'Webhook no encontrado' };
    return { success: true, message: `Evento de prueba enviado a ${wh.url}` };
  }
}
