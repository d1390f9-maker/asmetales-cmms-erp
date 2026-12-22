import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VentaPOS, DetallePOS } from './pos.entity';
import { POSService } from './pos.service';
import { POSController } from './pos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([VentaPOS, DetallePOS])],
  controllers: [POSController],
  providers: [POSService],
})
export class POSModule {}
