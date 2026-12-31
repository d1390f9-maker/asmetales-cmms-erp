import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataRetentionPolicy } from './data-retention.entity';
import { DataRetentionController } from './data-retention.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DataRetentionPolicy])],
  controllers: [DataRetentionController],
})
export class DataRetentionModule {}
