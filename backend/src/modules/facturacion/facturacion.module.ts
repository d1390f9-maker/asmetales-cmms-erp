import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Factura, DetalleFactura, ResolucionDian } from './facturacion.entity';
import { FacturacionService } from './facturacion.service';
import { FacturacionController } from './facturacion.controller';
import { DianElectronicaService } from './dian-electronica.service';
import { Empresa } from '../empresas/empresa.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Proveedor } from '../proveedores/proveedor.entity';
import { ContabilidadModule } from '../contabilidad/contabilidad.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Factura, DetalleFactura, ResolucionDian, Empresa, Cliente, Proveedor]),
    ContabilidadModule,
  ],
  controllers: [FacturacionController],
  providers: [FacturacionService, DianElectronicaService],
  exports: [FacturacionService, DianElectronicaService],
})
export class FacturacionModule {}
