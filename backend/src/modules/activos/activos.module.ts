import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activo, LecturaMedidor } from './activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';
import { ActivosService } from './activos.service';
import { ActivosController } from './activos.controller';
@Module({
  imports: [TypeOrmModule.forFeature([Activo, LecturaMedidor, OrdenTrabajo, RegistroFalla])],
  providers: [ActivosService],
  controllers: [ActivosController],
  exports: [ActivosService],
})
export class ActivosModule {}
