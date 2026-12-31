import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Controller('metering')
@UseGuards(JwtAuthGuard)
export class MeteringController {
  constructor(@InjectDataSource() private ds: DataSource) {}

  @Get('my-usage')
  async myUsage(@Req() req: any) {
    const eid = req.user.empresa_id;
    const [usuarios, activos, ots, facturas, productos, storage] = await Promise.all([
      this.ds.query(`SELECT COUNT(*) as total FROM usuarios WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT COUNT(*) as total FROM activos_cmms WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT COUNT(*) as total FROM ordenes_trabajo WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT COUNT(*) as total FROM facturas WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT COUNT(*) as total FROM productos WHERE empresa_id = $1`, [eid]),
      this.ds.query(`SELECT COALESCE(SUM(tamano), 0) as total FROM attachments WHERE empresa_id = $1`, [eid]),
    ]);

    return {
      usuarios: parseInt(usuarios[0]?.total || '0'),
      activos: parseInt(activos[0]?.total || '0'),
      ordenes_trabajo: parseInt(ots[0]?.total || '0'),
      facturas: parseInt(facturas[0]?.total || '0'),
      productos: parseInt(productos[0]?.total || '0'),
      almacenamiento_bytes: parseInt(storage[0]?.total || '0'),
      almacenamiento_mb: Math.round(parseInt(storage[0]?.total || '0') / (1024 * 1024) * 100) / 100,
    };
  }

  @Get('all-tenants')
  @UseGuards(SuperAdminGuard)
  async allTenantsUsage() {
    const results = await this.ds.query(`
      SELECT
        e.id as empresa_id,
        e.nombre as empresa_nombre,
        (SELECT COUNT(*) FROM usuarios u WHERE u.empresa_id = e.id) as usuarios,
        (SELECT COUNT(*) FROM activos_cmms a WHERE a.empresa_id = e.id) as activos,
        (SELECT COUNT(*) FROM ordenes_trabajo ot WHERE ot.empresa_id = e.id) as ordenes_trabajo,
        (SELECT COUNT(*) FROM facturas f WHERE f.empresa_id = e.id) as facturas,
        (SELECT COUNT(*) FROM productos p WHERE p.empresa_id = e.id) as productos,
        (SELECT COALESCE(SUM(tamano), 0) FROM attachments att WHERE att.empresa_id = e.id) as storage_bytes
      FROM empresas e
      ORDER BY usuarios DESC
      LIMIT 50
    `);

    return results.map((r: any) => ({
      empresa_id: r.empresa_id,
      empresa_nombre: r.empresa_nombre,
      usuarios: parseInt(r.usuarios),
      activos: parseInt(r.activos),
      ordenes_trabajo: parseInt(r.ordenes_trabajo),
      facturas: parseInt(r.facturas),
      productos: parseInt(r.productos),
      storage_mb: Math.round(parseInt(r.storage_bytes) / (1024 * 1024) * 100) / 100,
    }));
  }
}
