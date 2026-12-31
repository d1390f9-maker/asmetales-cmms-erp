import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThresholdAlert, ThresholdAlertHistory } from './threshold-alert.entity';
import { ThresholdAlertsController } from './threshold-alerts.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ThresholdAlert, ThresholdAlertHistory])],
  controllers: [ThresholdAlertsController],
})
export class ThresholdAlertsModule {}
