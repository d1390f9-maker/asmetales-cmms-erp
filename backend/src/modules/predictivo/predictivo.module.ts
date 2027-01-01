import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PredictivoController } from './predictivo.controller';
import { PredictivoService } from './predictivo.service';
import { MedicionPredictiva, AlertaPredictiva } from './predictivo.entity';
import { Activo } from '../activos/activo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MedicionPredictiva, AlertaPredictiva, Activo])],
  controllers: [PredictivoController],
  providers: [PredictivoService],
  exports: [PredictivoService],
})
export class PredictivoModule {}
