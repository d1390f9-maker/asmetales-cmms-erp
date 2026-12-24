import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentoTecnico } from './aprendizaje.entity';
import { AprendizajeService } from './aprendizaje.service';
import { AprendizajeController } from './aprendizaje.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DocumentoTecnico])],
  controllers: [AprendizajeController],
  providers: [AprendizajeService],
  exports: [AprendizajeService],
})
export class AprendizajeModule {}
