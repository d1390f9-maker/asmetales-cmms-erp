import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Remision } from './remision.entity';
import { RemisionesService } from './remisiones.service';
import { RemisionesController } from './remisiones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Remision])],
  providers: [RemisionesService],
  controllers: [RemisionesController],
  exports: [RemisionesService],
})
export class RemisionesModule {}
