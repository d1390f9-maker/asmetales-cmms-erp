import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recaudo, NotaCredito } from './cartera.entity';
import { CarteraService } from './cartera.service';
import { CarteraController } from './cartera.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Recaudo, NotaCredito])],
  controllers: [CarteraController],
  providers: [CarteraService],
  exports: [CarteraService],
})
export class CarteraModule {}
