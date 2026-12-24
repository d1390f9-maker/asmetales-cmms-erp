import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PortalClienteController } from './portal-cliente.controller';
import { PortalClienteService } from './portal-cliente.service';
import { Cliente } from '../clientes/cliente.entity';
import { Cotizacion } from '../cotizaciones/cotizacion.entity';
import { Factura } from '../facturacion/facturacion.entity';
import { Remision } from '../remisiones/remision.entity';
import { OcCliente } from '../oc-clientes/oc-cliente.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { Inspeccion360 } from '../inspecciones/inspeccion.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Cliente,
      Cotizacion,
      Factura,
      Remision,
      OcCliente,
      OrdenTrabajo,
      Inspeccion360,
    ]),
  ],
  controllers: [PortalClienteController],
  providers: [PortalClienteService],
})
export class PortalClienteModule {}
