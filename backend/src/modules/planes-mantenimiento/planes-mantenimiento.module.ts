import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanMantenimiento } from './plan-mantenimiento.entity';
import { Activo } from '../activos/activo.entity';
import { PlanesMantenimientoService } from './planes-mantenimiento.service';
import { PlanesMantenimientoController } from './planes-mantenimiento.controller';
@Module({
  imports: [TypeOrmModule.forFeature([PlanMantenimiento, Activo])],
  providers: [PlanesMantenimientoService],
  controllers: [PlanesMantenimientoController],
  exports: [PlanesMantenimientoService],
})
export class PlanesMantenimientoModule {}
