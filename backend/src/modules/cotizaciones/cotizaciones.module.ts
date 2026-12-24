import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cotizacion, DetalleCotizacion } from './cotizacion.entity';
import { Proveedor } from '../proveedores/proveedor.entity';
import { CotizacionesService } from './cotizaciones.service';
import { CotizacionesController } from './cotizaciones.controller';
@Module({
  imports: [TypeOrmModule.forFeature([Cotizacion, DetalleCotizacion, Proveedor])],
  providers: [CotizacionesService],
  controllers: [CotizacionesController],
  exports: [CotizacionesService],
})
export class CotizacionesModule {}
