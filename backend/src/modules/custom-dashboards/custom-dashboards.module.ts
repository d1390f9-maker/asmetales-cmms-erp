import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomDashboard } from './custom-dashboard.entity';
import { CustomDashboardsController } from './custom-dashboards.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CustomDashboard])],
  controllers: [CustomDashboardsController],
})
export class CustomDashboardsModule {}
