import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  ConfigClave,
  ConfigValor,
  TamanoEmpresa,
  PlanModulo,
  SuscripcionExtra,
  PlantillaSector,
} from './configuracion.entity';
import { CampoExtraDefinicion, CampoExtraValor } from './campos-extra.entity';
import { FlujoAprobacion, SolicitudAprobacion } from './aprobaciones.entity';
import { FeatureFlag } from '../../common/entities/feature-flag.entity';
import { ConfiguracionService } from './configuracion.service';
import { CamposExtraService } from './campos-extra.service';
import { AprobacionesService } from './aprobaciones.service';
import { FeatureFlagsService } from '../../common/services/feature-flags.service';
import { ConfiguracionController, ContextoController } from './configuracion.controller';
import { CamposExtraController } from './campos-extra.controller';
import { AprobacionesController } from './aprobaciones.controller';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([
      ConfigClave,
      ConfigValor,
      TamanoEmpresa,
      PlanModulo,
      SuscripcionExtra,
      PlantillaSector,
      CampoExtraDefinicion,
      CampoExtraValor,
      FlujoAprobacion,
      SolicitudAprobacion,
      FeatureFlag,
    ]),
  ],
  controllers: [ConfiguracionController, ContextoController, CamposExtraController, AprobacionesController],
  providers: [ConfiguracionService, CamposExtraService, AprobacionesService, FeatureFlagsService],
  exports: [ConfiguracionService, CamposExtraService, AprobacionesService, FeatureFlagsService],
})
export class ConfiguracionModule {}
