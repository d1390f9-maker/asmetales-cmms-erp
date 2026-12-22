import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenServicio, HoraServicio, RepuestoServicio } from './ordenes-servicio.entity';
import { Inventario, MovimientoInventario } from '../inventario/inventario.entity';
import { OrdenesServicioService } from './ordenes-servicio.service';
import { OrdenesServicioController } from './ordenes-servicio.controller';

@Module({
  imports: [TypeOrmModule.forFeature([OrdenServicio, HoraServicio, RepuestoServicio, Inventario, MovimientoInventario])],
  controllers: [OrdenesServicioController],
  providers: [OrdenesServicioService],
  exports: [OrdenesServicioService],
})
export class OrdenesServicioModule {}
