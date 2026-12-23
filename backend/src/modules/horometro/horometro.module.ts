import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LecturaHorometro } from './horometro.entity';
import { Activo } from '../activos/activo.entity';
import { HorometroService } from './horometro.service';
import { HorometroController } from './horometro.controller';

@Module({
  imports: [TypeOrmModule.forFeature([LecturaHorometro, Activo])],
  controllers: [HorometroController],
  providers: [HorometroService],
  exports: [HorometroService],
})
export class HorometroModule {}
