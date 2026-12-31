import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WidgetConfig } from './widget-config.entity';
import { WidgetsController } from './widgets.controller';

@Module({
  imports: [TypeOrmModule.forFeature([WidgetConfig])],
  controllers: [WidgetsController],
})
export class WidgetsModule {}
