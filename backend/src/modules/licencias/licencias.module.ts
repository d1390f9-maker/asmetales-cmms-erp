import { Global, Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Plan, Suscripcion, ModuloCatalogo, AuditLog } from './licencia.entity';
import { LicenciasService } from './licencias.service';
import { LicenciasController } from './licencias.controller';
import { ModuloHabilitadoGuard } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor } from '../../common/interceptors/audit.interceptor';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Plan, Suscripcion, ModuloCatalogo, AuditLog])],
  controllers: [LicenciasController],
  providers: [
    LicenciasService,
    { provide: APP_GUARD, useClass: ModuloHabilitadoGuard },
    AuditInterceptor,
  ],
  exports: [LicenciasService, AuditInterceptor],
})
export class LicenciasModule {}
