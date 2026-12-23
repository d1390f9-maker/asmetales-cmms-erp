import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfiguracionEquipo } from '../registro-horas/registro-horas.entity';
import { CaracterizacionController } from './caracterizacion.controller';
import { CaracterizacionService } from './caracterizacion.service';

@Module({
  imports: [TypeOrmModule.forFeature([ConfiguracionEquipo])],
  controllers: [CaracterizacionController],
  providers: [CaracterizacionService],
})
export class CaracterizacionModule {}
