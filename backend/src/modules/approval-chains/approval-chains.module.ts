import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApprovalChain, ApprovalRequest } from './approval-chain.entity';
import { ApprovalChainsController } from './approval-chains.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ApprovalChain, ApprovalRequest])],
  controllers: [ApprovalChainsController],
})
export class ApprovalChainsModule {}
