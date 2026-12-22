import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Empleado, Nomina, DetalleNomina } from './nomina.entity';
import { NominaService } from './nomina.service';
import { NominaController } from './nomina.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Empleado, Nomina, DetalleNomina])],
  controllers: [NominaController],
  providers: [NominaService],
  exports: [NominaService],
})
export class NominaModule {}
