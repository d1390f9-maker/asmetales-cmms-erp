import { Controller, Get, Query, Res, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DataSource } from 'typeorm';
import { Response } from 'express';

@ApiTags('Reportes Export')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reportes/export')
export class ReportesExportController {
  constructor(private readonly ds: DataSource) {}

  @Get('csv')
  @ApiOperation({ summary: 'Exportar módulo a CSV' })
  @ApiQuery({ name: 'modulo', enum: ['activos', 'ordenes_trabajo', 'inventario', 'facturas', 'clientes', 'empleados', 'ordenes_servicio', 'planes_pm'] })
  async exportCsv(
    @Query('modulo') modulo: string,
    @Req() req: any,
    @Res() res: Response,
  ) {
    const eid = req.user.empresa_id;
    const config = EXPORT_CONFIG[modulo];
    if (!config) {
      res.status(400).json({ error: 'Módulo no soportado' });
      return;
    }

    const rows = await this.ds.query(
      `SELECT ${config.columns.join(', ')} FROM ${config.table} WHERE empresa_id = $1 ORDER BY id DESC LIMIT 10000`,
      [eid],
    );

    const header = config.columns.join(',');
    const lines = rows.map((r: any) =>
      config.columns.map(c => {
        const v = r[c];
        if (v === null || v === undefined) return '';
        const s = String(v);
        return s.includes(',') || s.includes('"') || s.includes('\n')
          ? `"${s.replace(/"/g, '""')}"` : s;
      }).join(','),
    );

    const csv = [header, ...lines].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${modulo}_${new Date().toISOString().slice(0, 10)}.csv"`);
    res.send('\uFEFF' + csv);
  }

  @Get('resumen')
  @ApiOperation({ summary: 'Resumen ejecutivo multi-módulo' })
  async resumen(@Req() req: any) {
    const eid = req.user.empresa_id;

    const [[activos], [ot], [inv], [fact], [clientes]] = await Promise.all([
      this.ds.query(`SELECT count(*) as total FROM activos_cmms WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT count(*) as total, count(*) FILTER (WHERE estado IN ('abierta','en_progreso')) as abiertas FROM ordenes_trabajo WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT count(*) as total, count(*) FILTER (WHERE stock_actual <= stock_minimo) as bajo_stock FROM inventario WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT count(*) as total, COALESCE(sum(total),0) as monto_total, count(*) FILTER (WHERE estado = 'pendiente') as pendientes FROM facturas WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT count(*) as total FROM clientes WHERE empresa_id = $1`, [eid]),
    ]);

    return {
      activos: { total: parseInt(activos.total) },
      ordenes_trabajo: { total: parseInt(ot.total), abiertas: parseInt(ot.abiertas) },
      inventario: { total: parseInt(inv.total), bajo_stock: parseInt(inv.bajo_stock) },
      facturacion: { total: parseInt(fact.total), monto_total: parseFloat(fact.monto_total), pendientes: parseInt(fact.pendientes) },
      clientes: { total: parseInt(clientes.total) },
      generado_at: new Date().toISOString(),
    };
  }
}

const EXPORT_CONFIG: Record<string, { table: string; columns: string[] }> = {
  activos: {
    table: 'activos_cmms',
    columns: ['id', 'nombre', 'codigo', 'tipo', 'marca', 'modelo', 'serial', 'ubicacion', 'estado', 'fecha_adquisicion', 'created_at'],
  },
  ordenes_trabajo: {
    table: 'ordenes_trabajo',
    columns: ['id', 'consecutivo', 'activo_nombre', 'tipo', 'subtipo', 'descripcion', 'prioridad', 'estado', 'fecha_programada', 'fecha_cierre', 'responsable_nombre', 'costo_total'],
  },
  inventario: {
    table: 'inventario',
    columns: ['id', 'codigo', 'nombre', 'descripcion', 'categoria', 'unidad', 'stock_actual', 'stock_minimo', 'costo_unitario', 'ubicacion'],
  },
  facturas: {
    table: 'facturas',
    columns: ['id', 'consecutivo', 'prefijo', 'tipo', 'fecha', 'fecha_vencimiento', 'descripcion', 'subtotal', 'iva', 'total', 'saldo', 'estado', 'forma_pago'],
  },
  clientes: {
    table: 'clientes',
    columns: ['id', 'nombre', 'nit', 'contacto', 'telefono', 'email', 'direccion', 'ciudad'],
  },
  empleados: {
    table: 'empleados',
    columns: ['id', 'nombre', 'documento', 'cargo', 'departamento', 'salario_base', 'fecha_ingreso', 'activo'],
  },
  ordenes_servicio: {
    table: 'ordenes_servicio',
    columns: ['id', 'consecutivo', 'cliente_nombre', 'activo_nombre', 'tipo_servicio', 'estado', 'prioridad', 'fecha_inicio', 'fecha_fin', 'costo_total'],
  },
  planes_pm: {
    table: 'planes_mantenimiento',
    columns: ['id', 'nombre', 'tipo', 'frecuencia_valor', 'frecuencia_unidad', 'proxima_ejecucion', 'estado'],
  },
};
