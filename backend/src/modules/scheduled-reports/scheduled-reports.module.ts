import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduledReport } from './scheduled-report.entity';
import { ScheduledReportsController } from './scheduled-reports.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ScheduledReport])],
  controllers: [ScheduledReportsController],
})
export class ScheduledReportsModule {}
