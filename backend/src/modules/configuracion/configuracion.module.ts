import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  ConfigClave,
  ConfigValor,
  TamanoEmpresa,
  PlanModulo,
  SuscripcionExtra,
} from './configuracion.entity';
import { ConfiguracionService } from './configuracion.service';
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
    ]),
  ],
  controllers: [ConfiguracionController, ContextoController],
  providers: [ConfiguracionService],
  exports: [ConfiguracionService],
})
export class ConfiguracionModule {}
