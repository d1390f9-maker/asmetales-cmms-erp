import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  Pais,
  Subdivision,
  Ciudad,
  Moneda,
  TasaCambio,
  EntidadLegal,
  PaquetePais,
} from './geografia.entity';
import { GeografiaService } from './geografia.service';
import { GeografiaController, EntidadesLegalesController } from './geografia.controller';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Pais,
      Subdivision,
      Ciudad,
      Moneda,
      TasaCambio,
      EntidadLegal,
      PaquetePais,
    ]),
  ],
  controllers: [GeografiaController, EntidadesLegalesController],
  providers: [GeografiaService],
  exports: [GeografiaService],
})
export class GeografiaModule {}
