import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CodigoServicio } from './codigo-servicio.entity';
import { CodigosServicioService } from './codigos-servicio.service';
import { CodigosServicioController } from './codigos-servicio.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CodigoServicio])],
  controllers: [CodigosServicioController],
  providers: [CodigosServicioService],
  exports: [CodigosServicioService, TypeOrmModule],
})
export class CodigosServicioModule {}
