import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Remision } from './remision.entity';
import { Proveedor } from '../proveedores/proveedor.entity';
import { RemisionesService } from './remisiones.service';
import { RemisionesController } from './remisiones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Remision, Proveedor])],
  providers: [RemisionesService],
  controllers: [RemisionesController],
  exports: [RemisionesService],
})
export class RemisionesModule {}
