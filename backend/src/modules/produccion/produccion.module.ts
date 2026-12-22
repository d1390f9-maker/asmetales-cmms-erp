import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BOM, BOMDetalle, OrdenProduccion } from './produccion.entity';
import { ProduccionService } from './produccion.service';
import { ProduccionController } from './produccion.controller';

@Module({
  imports: [TypeOrmModule.forFeature([BOM, BOMDetalle, OrdenProduccion])],
  controllers: [ProduccionController],
  providers: [ProduccionService],
  exports: [ProduccionService],
})
export class ProduccionModule {}
