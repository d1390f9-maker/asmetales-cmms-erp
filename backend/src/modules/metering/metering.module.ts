import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsageRecord } from './usage-record.entity';
import { MeteringController } from './metering.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UsageRecord])],
  controllers: [MeteringController],
})
export class MeteringModule {}
