import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Empresa } from './empresa.entity';
import { EmpresasService } from './empresas.service';
import { EmpresasController } from './empresas.controller';
import { OnboardingService } from './onboarding.service';
import { Plan } from '../licencias/licencia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Empresa, Plan])],
  providers: [EmpresasService, OnboardingService],
  controllers: [EmpresasController],
  exports: [EmpresasService, OnboardingService],
})
export class EmpresasModule {}
