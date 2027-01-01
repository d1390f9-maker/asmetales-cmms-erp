import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NlpFallasController } from './nlp-fallas.controller';
import { NlpFallasService } from './nlp-fallas.service';
import { RegistroFalla } from '../fallas/falla.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RegistroFalla])],
  controllers: [NlpFallasController],
  providers: [NlpFallasService],
  exports: [NlpFallasService],
})
export class NlpFallasModule {}
