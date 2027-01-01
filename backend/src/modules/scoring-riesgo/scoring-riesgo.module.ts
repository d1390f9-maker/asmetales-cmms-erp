import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScoringRiesgoController } from './scoring-riesgo.controller';
import { ScoringRiesgoService } from './scoring-riesgo.service';
import { Activo } from '../activos/activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Activo, OrdenTrabajo, RegistroFalla])],
  controllers: [ScoringRiesgoController],
  providers: [ScoringRiesgoService],
  exports: [ScoringRiesgoService],
})
export class ScoringRiesgoModule {}
