import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CostCenter, CostAllocation } from './cost-center.entity';
import { CostCentersController } from './cost-centers.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CostCenter, CostAllocation])],
  controllers: [CostCentersController],
})
export class CostCentersModule {}
