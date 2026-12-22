import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activo } from '../activos/activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { PlanMantenimiento } from '../planes-mantenimiento/plan-mantenimiento.entity';
import { RegistroFalla } from '../fallas/falla.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Inventario } from '../inventario/inventario.entity';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Activo, OrdenTrabajo, PlanMantenimiento, RegistroFalla, Cliente, Inventario])],
  providers: [DashboardService],
  controllers: [DashboardController],
})
export class DashboardModule {}
