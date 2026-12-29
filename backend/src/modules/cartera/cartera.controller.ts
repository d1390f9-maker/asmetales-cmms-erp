import { Controller, Get, Post, Delete, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { CarteraService } from './cartera.service';
import { CreateRecaudoDto, CreateNotaCreditoDto } from './dto/create-cartera.dto';

@ApiTags('Cartera')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(AuditInterceptor)
@Auditar('recaudo')
@RequiereModulo('cartera')
@Controller('cartera')
export class CarteraController {
  constructor(private readonly service: CarteraService) {}

  @Get('recaudos')
  findRecaudos(@Req() req: any) {
    return this.service.findAllRecaudos(req.user.empresa_id, req.user.cliente_id || undefined);
  }

  @Post('recaudos')
  createRecaudo(@Body() data: CreateRecaudoDto, @Req() req: any) {
    return this.service.createRecaudo(req.user.empresa_id, data);
  }

  @Delete('recaudos/:id')
  deleteRecaudo(@Param('id') id: string, @Req() req: any) {
    return this.service.deleteRecaudo(id, req.user.empresa_id);
  }

  @Get('notas-credito')
  findNotas(@Req() req: any) {
    return this.service.findAllNotas(req.user.empresa_id, req.user.cliente_id || undefined);
  }

  @Post('notas-credito')
  createNota(@Body() data: CreateNotaCreditoDto, @Req() req: any) {
    return this.service.createNotaCredito(req.user.empresa_id, data);
  }

  @Delete('notas-credito/:id')
  deleteNota(@Param('id') id: string, @Req() req: any) {
    return this.service.deleteNotaCredito(id, req.user.empresa_id);
  }

  @Get('edad')
  getEdadCartera(@Req() req: any) {
    return this.service.getEdadCartera(req.user.empresa_id, req.user.cliente_id || undefined);
  }
}
