import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OcCliente, DetalleOcCliente } from './oc-cliente.entity';
import { OcClientesService } from './oc-clientes.service';
import { OcClientesController } from './oc-clientes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([OcCliente, DetalleOcCliente])],
  providers: [OcClientesService],
  controllers: [OcClientesController],
  exports: [OcClientesService],
})
export class OcClientesModule {}
