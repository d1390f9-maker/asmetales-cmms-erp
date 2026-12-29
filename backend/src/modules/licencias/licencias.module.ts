import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Plan, Suscripcion, ModuloCatalogo, AuditLog } from './licencia.entity';
import { LicenciasService } from './licencias.service';
import { LicenciasController } from './licencias.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Plan, Suscripcion, ModuloCatalogo, AuditLog])],
  controllers: [LicenciasController],
  providers: [LicenciasService],
  exports: [LicenciasService],
})
export class LicenciasModule {}
