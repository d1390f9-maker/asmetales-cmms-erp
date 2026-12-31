import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { BulkOperation } from './bulk-operation.entity';
import { IsString, IsNotEmpty, IsArray, IsOptional, ArrayMinSize } from 'class-validator';

class BulkActionDto {
  @IsString()
  @IsNotEmpty()
  entidad: string;

  @IsString()
  @IsNotEmpty()
  accion: string;

  @IsArray()
  @ArrayMinSize(1)
  ids: number[];

  @IsOptional()
  parametros?: Record<string, any>;
}

const ENTIDAD_TABLE_MAP: Record<string, string> = {
  activos_cmms: 'activos_cmms',
  ordenes_trabajo: 'ordenes_trabajo',
  planes_mantenimiento: 'planes_mantenimiento',
  inventario: 'inventario',
  facturas: 'facturas',
  cotizaciones: 'cotizaciones',
  ordenes_servicio: 'ordenes_servicio',
  clientes: 'clientes',
  empleados: 'empleados',
};

const ACCION_SQL_MAP: Record<string, (params?: any) => string> = {
  archivar: () => `estado = 'archivado'`,
  activar: () => `estado = 'activo'`,
  eliminar_soft: () => `eliminado = true`,
  cambiar_estado: (p) => `estado = '${(p?.estado || '').replace(/'/g, '')}'`,
  asignar: (p) => `responsable_id = ${parseInt(p?.responsable_id) || 0}`,
};

@Controller('bulk-operations')
@UseGuards(JwtAuthGuard)
export class BulkOperationsController {
  constructor(
    @InjectRepository(BulkOperation)
    private readonly repo: Repository<BulkOperation>,
    private readonly dataSource: DataSource,
  ) {}

  @Get()
  async history(@Req() req: any) {
    return this.repo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
      take: 50,
    });
  }

  @Post()
  async execute(@Body() dto: BulkActionDto, @Req() req: any) {
    const table = ENTIDAD_TABLE_MAP[dto.entidad];
    if (!table) return { error: 'Entidad no soportada' };

    const sqlBuilder = ACCION_SQL_MAP[dto.accion];
    if (!sqlBuilder) return { error: 'Acción no soportada' };

    const setClause = sqlBuilder(dto.parametros);
    const placeholders = dto.ids.map((_, i) => `$${i + 2}`).join(',');
    const empresaId = req.user.empresa_id;

    let exitosos = 0;
    let fallidos = 0;

    try {
      const result = await this.dataSource.query(
        `UPDATE ${table} SET ${setClause} WHERE empresa_id = $1 AND id IN (${placeholders})`,
        [empresaId, ...dto.ids],
      );
      exitosos = result[1] || dto.ids.length;
    } catch {
      fallidos = dto.ids.length;
    }

    const op = this.repo.create({
      empresa_id: empresaId,
      entidad: dto.entidad,
      accion: dto.accion,
      ids: dto.ids,
      parametros: dto.parametros,
      total: dto.ids.length,
      exitosos,
      fallidos,
      estado: fallidos > 0 ? 'con_errores' : 'completado',
      ejecutado_por: req.user.nombre || req.user.email,
    });

    return this.repo.save(op);
  }
}
