import { Controller, Get, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RegistroHorasService } from './registro-horas.service';

@ApiTags('Registro de Horas') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@UseInterceptors(AuditInterceptor)
@Auditar('registro_hora')
@RequiereModulo('registro-horas')
@Controller('registro-horas')
export class RegistroHorasController {
  constructor(private readonly service: RegistroHorasService) {}

  @Get() @ApiOperation({ summary: 'Listar registros de horas' })
  findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAllHoras(eid); }

  @Get('compensatorios') @ApiOperation({ summary: 'Listar compensatorios' })
  compensatorios(@CurrentUser('empresa_id') eid: string) { return this.service.findAllCompensatorios(eid); }

  @Get('recargos') @ApiOperation({ summary: 'Listar recargos de horas extra' })
  recargos(@CurrentUser('empresa_id') eid: string) { return this.service.findAllRecargos(eid); }

  @Get('configuraciones') @ApiOperation({ summary: 'Listar configuraciones de equipo' })
  configuraciones(@CurrentUser('empresa_id') eid: string) { return this.service.findAllConfiguraciones(eid); }

  @Get('resumen') @ApiOperation({ summary: 'Resumen de registros' })
  resumen(@CurrentUser('empresa_id') eid: string) { return this.service.resumen(eid); }
}
