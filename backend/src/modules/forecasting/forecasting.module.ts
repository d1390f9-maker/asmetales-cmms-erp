import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ForecastingController } from './forecasting.controller';
import { ForecastingService } from './forecasting.service';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrdenTrabajo, RegistroFalla])],
  controllers: [ForecastingController],
  providers: [ForecastingService],
  exports: [ForecastingService],
})
export class ForecastingModule {}
