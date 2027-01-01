import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApmBachhusController } from './apm-backhus.controller';
import { ApmBachhusService } from './apm-backhus.service';
import { Activo } from '../activos/activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { OrdenServicio } from '../ordenes-servicio/ordenes-servicio.entity';
import { RegistroFalla } from '../fallas/falla.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Activo, OrdenTrabajo, OrdenServicio, RegistroFalla])],
  controllers: [ApmBachhusController],
  providers: [ApmBachhusService],
  exports: [ApmBachhusService],
})
export class ApmBachhusModule {}
