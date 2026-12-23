import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistroHoras, Compensatorio, RecargoHorasExtra, ConfiguracionEquipo } from './registro-horas.entity';
import { RegistroHorasService } from './registro-horas.service';
import { RegistroHorasController } from './registro-horas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RegistroHoras, Compensatorio, RecargoHorasExtra, ConfiguracionEquipo])],
  providers: [RegistroHorasService],
  controllers: [RegistroHorasController],
  exports: [RegistroHorasService],
})
export class RegistroHorasModule {}
