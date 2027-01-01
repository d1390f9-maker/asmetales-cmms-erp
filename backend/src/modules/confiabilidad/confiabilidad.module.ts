import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfiabilidadController } from './confiabilidad.controller';
import { ConfiabilidadService } from './confiabilidad.service';
import { AnalisisAMEF, ModoFallaAMEF } from './confiabilidad.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';
import { Activo } from '../activos/activo.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AnalisisAMEF, ModoFallaAMEF, OrdenTrabajo, RegistroFalla, Activo]),
  ],
  controllers: [ConfiabilidadController],
  providers: [ConfiabilidadService],
  exports: [ConfiabilidadService],
})
export class ConfiabilidadModule {}
