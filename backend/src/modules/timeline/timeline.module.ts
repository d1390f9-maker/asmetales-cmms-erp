import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActivityTimeline } from './timeline.entity';
import { TimelineController } from './timeline.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ActivityTimeline])],
  controllers: [TimelineController],
  exports: [TypeOrmModule],
})
export class TimelineModule {}
