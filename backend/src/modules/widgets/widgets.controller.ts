import { Controller, Get, Put, Body, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WidgetConfig } from './widget-config.entity';

const DEFAULT_LAYOUT = [
  { widget_id: 'kpi_ot', x: 0, y: 0, w: 3, h: 1, visible: true },
  { widget_id: 'kpi_pm', x: 3, y: 0, w: 3, h: 1, visible: true },
  { widget_id: 'kpi_inventario', x: 6, y: 0, w: 3, h: 1, visible: true },
  { widget_id: 'kpi_facturacion', x: 9, y: 0, w: 3, h: 1, visible: true },
  { widget_id: 'chart_ot_estado', x: 0, y: 1, w: 6, h: 2, visible: true },
  { widget_id: 'chart_facturacion', x: 6, y: 1, w: 6, h: 2, visible: true },
  { widget_id: 'table_ot_recientes', x: 0, y: 3, w: 6, h: 2, visible: true },
  { widget_id: 'table_alertas', x: 6, y: 3, w: 6, h: 2, visible: true },
  { widget_id: 'chart_cartera', x: 0, y: 5, w: 4, h: 2, visible: true },
  { widget_id: 'chart_inventario', x: 4, y: 5, w: 4, h: 2, visible: true },
  { widget_id: 'timeline_reciente', x: 8, y: 5, w: 4, h: 2, visible: true },
];

@Controller('widgets')
@UseGuards(JwtAuthGuard)
export class WidgetsController {
  constructor(
    @InjectRepository(WidgetConfig)
    private readonly repo: Repository<WidgetConfig>,
  ) {}

  @Get()
  async getLayout(@Req() req: any) {
    const config = await this.repo.findOne({
      where: { empresa_id: req.user.empresa_id, usuario_id: req.user.sub },
    });
    return { layout: config?.layout || DEFAULT_LAYOUT };
  }

  @Put()
  async saveLayout(@Body() body: { layout: any[] }, @Req() req: any) {
    let config = await this.repo.findOne({
      where: { empresa_id: req.user.empresa_id, usuario_id: req.user.sub },
    });
    if (config) {
      config.layout = body.layout;
    } else {
      config = this.repo.create({
        empresa_id: req.user.empresa_id,
        usuario_id: req.user.sub,
        layout: body.layout,
      });
    }
    return this.repo.save(config);
  }
}
