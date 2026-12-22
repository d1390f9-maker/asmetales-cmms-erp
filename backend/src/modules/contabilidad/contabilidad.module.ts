import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuentaContable, AsientoContable, MovimientoContable } from './contabilidad.entity';
import { ContabilidadService } from './contabilidad.service';
import { ContabilidadController } from './contabilidad.controller';
import { AutoContabilizacionService } from './auto-contabilizacion.service';

@Module({
  imports: [TypeOrmModule.forFeature([CuentaContable, AsientoContable, MovimientoContable])],
  controllers: [ContabilidadController],
  providers: [ContabilidadService, AutoContabilizacionService],
  exports: [ContabilidadService, AutoContabilizacionService],
})
export class ContabilidadModule {}
