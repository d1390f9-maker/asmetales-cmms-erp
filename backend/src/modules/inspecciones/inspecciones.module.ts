import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Inspeccion360, DetalleInspeccion360 } from './inspeccion.entity';
import { Activo } from '../activos/activo.entity';
import { Cotizacion } from '../cotizaciones/cotizacion.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { InspeccionesService } from './inspecciones.service';
import { InspeccionesController } from './inspecciones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Inspeccion360, DetalleInspeccion360, Activo, Cotizacion, OrdenTrabajo])],
  controllers: [InspeccionesController],
  providers: [InspeccionesService],
  exports: [InspeccionesService],
})
export class InspeccionesModule {}
