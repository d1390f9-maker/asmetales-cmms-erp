import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChangelogEntry } from './changelog.entity';
import { ChangelogController } from './changelog.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ChangelogEntry])],
  controllers: [ChangelogController],
})
export class ChangelogModule {}
