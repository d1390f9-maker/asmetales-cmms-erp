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
import { FeatureFlag } from '../../common/entities/feature-flag.entity';
import { ConfiguracionService } from './configuracion.service';
import { FeatureFlagsService } from '../../common/services/feature-flags.service';
import { ConfiguracionController, ContextoController } from './configuracion.controller';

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
      FeatureFlag,
    ]),
  ],
  controllers: [ConfiguracionController, ContextoController],
  providers: [ConfiguracionService, FeatureFlagsService],
  exports: [ConfiguracionService, FeatureFlagsService],
})
export class ConfiguracionModule {}
