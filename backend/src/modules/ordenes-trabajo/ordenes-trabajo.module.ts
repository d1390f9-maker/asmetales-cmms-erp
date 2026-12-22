import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenTrabajo, OtRepuesto } from './orden-trabajo.entity';
import { Inventario, MovimientoInventario } from '../inventario/inventario.entity';
import { OrdenesTrabajoService } from './ordenes-trabajo.service';
import { OrdenesTrabajoController } from './ordenes-trabajo.controller';
@Module({
  imports: [TypeOrmModule.forFeature([OrdenTrabajo, OtRepuesto, Inventario, MovimientoInventario])],
  providers: [OrdenesTrabajoService],
  controllers: [OrdenesTrabajoController],
  exports: [OrdenesTrabajoService, TypeOrmModule],
})
export class OrdenesTrabajoModule {}
