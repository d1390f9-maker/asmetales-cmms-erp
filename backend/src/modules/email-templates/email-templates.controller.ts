import { Controller, Get, Post, Put, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DataSource } from 'typeorm';
import { EmailTemplate } from './email-template.entity';

const TIPOS_TEMPLATE = [
  { tipo: 'bienvenida', label: 'Bienvenida nuevo usuario', variables: ['{{nombre}}', '{{empresa}}', '{{email}}', '{{url_login}}'] },
  { tipo: 'ot_asignada', label: 'Orden de trabajo asignada', variables: ['{{ot_numero}}', '{{activo}}', '{{tipo}}', '{{tecnico}}', '{{fecha}}'] },
  { tipo: 'ot_completada', label: 'Orden de trabajo completada', variables: ['{{ot_numero}}', '{{activo}}', '{{tecnico}}', '{{fecha_completada}}'] },
  { tipo: 'factura_emitida', label: 'Factura emitida', variables: ['{{factura_numero}}', '{{cliente}}', '{{total}}', '{{moneda}}', '{{fecha_vencimiento}}'] },
  { tipo: 'pago_recibido', label: 'Pago recibido', variables: ['{{factura_numero}}', '{{monto}}', '{{moneda}}', '{{fecha}}'] },
  { tipo: 'inventario_bajo', label: 'Alerta de inventario bajo', variables: ['{{producto}}', '{{stock_actual}}', '{{stock_minimo}}'] },
  { tipo: 'mantenimiento_programado', label: 'Mantenimiento programado', variables: ['{{activo}}', '{{tipo_mantenimiento}}', '{{fecha_programada}}'] },
  { tipo: 'suscripcion_por_vencer', label: 'Suscripción por vencer', variables: ['{{empresa}}', '{{plan}}', '{{fecha_vencimiento}}', '{{dias_restantes}}'] },
];

@ApiTags('Email Templates')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('email-templates')
export class EmailTemplatesController {
  constructor(private readonly ds: DataSource) {}

  @Get()
  @ApiOperation({ summary: 'Listar templates del tenant' })
  async list(@Req() req: any) {
    const repo = this.ds.getRepository(EmailTemplate);
    return repo.find({ where: { empresa_id: req.user.empresa_id }, order: { tipo: 'ASC' } });
  }

  @Get('tipos')
  @ApiOperation({ summary: 'Listar tipos de template disponibles con variables' })
  async tipos() {
    return TIPOS_TEMPLATE;
  }

  @Post()
  @ApiOperation({ summary: 'Crear template de email' })
  async create(@Req() req: any, @Body() body: { tipo: string; asunto: string; cuerpo_html: string }) {
    const repo = this.ds.getRepository(EmailTemplate);
    return repo.save(repo.create({ empresa_id: req.user.empresa_id, ...body }));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar template de email' })
  async update(@Param('id') id: number, @Req() req: any, @Body() body: { asunto?: string; cuerpo_html?: string; activo?: boolean }) {
    const repo = this.ds.getRepository(EmailTemplate);
    await repo.update({ id, empresa_id: req.user.empresa_id }, body);
    return repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
  }

  @Post(':id/preview')
  @ApiOperation({ summary: 'Vista previa del template con datos de ejemplo' })
  async preview(@Param('id') id: number, @Req() req: any) {
    const repo = this.ds.getRepository(EmailTemplate);
    const tpl = await repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!tpl) return { error: 'Template no encontrado' };
    let html = tpl.cuerpo_html;
    html = html.replace(/\{\{nombre\}\}/g, 'Juan Ejemplo')
      .replace(/\{\{empresa\}\}/g, 'Empresa Demo')
      .replace(/\{\{email\}\}/g, 'demo@ejemplo.com')
      .replace(/\{\{url_login\}\}/g, 'https://app.apeiron.io/login')
      .replace(/\{\{ot_numero\}\}/g, 'OT-001')
      .replace(/\{\{activo\}\}/g, 'Volteadora BTR-200')
      .replace(/\{\{factura_numero\}\}/g, 'FV-001')
      .replace(/\{\{total\}\}/g, '$1,500,000')
      .replace(/\{\{moneda\}\}/g, 'COP');
    return { asunto: tpl.asunto, html };
  }
}
