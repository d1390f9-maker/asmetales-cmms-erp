import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BulkOperation } from './bulk-operation.entity';
import { BulkOperationsController } from './bulk-operations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([BulkOperation])],
  controllers: [BulkOperationsController],
})
export class BulkOperationsModule {}
