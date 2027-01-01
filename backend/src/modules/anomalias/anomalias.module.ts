import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnomaliasController } from './anomalias.controller';
import { AnomaliasService } from './anomalias.service';
import { MedicionPredictiva } from '../predictivo/predictivo.entity';
import { Activo, LecturaMedidor } from '../activos/activo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MedicionPredictiva, LecturaMedidor, Activo])],
  controllers: [AnomaliasController],
  providers: [AnomaliasService],
  exports: [AnomaliasService],
})
export class AnomaliasModule {}
