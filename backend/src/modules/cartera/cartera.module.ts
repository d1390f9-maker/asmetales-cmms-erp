import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recaudo, NotaCredito } from './cartera.entity';
import { Factura } from '../facturacion/facturacion.entity';
import { CarteraService } from './cartera.service';
import { CarteraController } from './cartera.controller';
import { ContabilidadModule } from '../contabilidad/contabilidad.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Recaudo, NotaCredito, Factura]),
    ContabilidadModule,
  ],
  controllers: [CarteraController],
  providers: [CarteraService],
  exports: [CarteraService],
})
export class CarteraModule {}
