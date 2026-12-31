import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IpWhitelist } from './ip-whitelist.entity';
import { IpWhitelistController } from './ip-whitelist.controller';

@Module({
  imports: [TypeOrmModule.forFeature([IpWhitelist])],
  controllers: [IpWhitelistController],
})
export class IpWhitelistModule {}
