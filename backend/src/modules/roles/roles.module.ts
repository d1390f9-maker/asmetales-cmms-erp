import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rol } from './rol.entity';
import { Usuario } from '../usuarios/usuario.entity';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { PermissionsGuard } from '../../common/guards/permissions.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Rol, Usuario])],
  providers: [
    RolesService,
    { provide: APP_GUARD, useClass: PermissionsGuard },
  ],
  controllers: [RolesController],
  exports: [RolesService],
})
export class RolesModule {}
