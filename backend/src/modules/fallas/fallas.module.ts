import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistroFalla } from './falla.entity';
import { FallasService } from './fallas.service';
import { FallasController } from './fallas.controller';
@Module({
  imports: [TypeOrmModule.forFeature([RegistroFalla])],
  providers: [FallasService],
  controllers: [FallasController],
  exports: [FallasService, TypeOrmModule],
})
export class FallasModule {}
