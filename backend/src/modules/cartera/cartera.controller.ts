import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CarteraService } from './cartera.service';
import { Recaudo, NotaCredito } from './cartera.entity';

@ApiTags('Cartera')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cartera')
export class CarteraController {
  constructor(private readonly service: CarteraService) {}

  @Get('recaudos')
  findRecaudos(@Req() req: any) {
    return this.service.findAllRecaudos(req.user.empresa_id);
  }

  @Post('recaudos')
  createRecaudo(@Body() data: Partial<Recaudo>, @Req() req: any) {
    return this.service.createRecaudo(req.user.empresa_id, data);
  }

  @Get('notas-credito')
  findNotas(@Req() req: any) {
    return this.service.findAllNotas(req.user.empresa_id);
  }

  @Post('notas-credito')
  createNota(@Body() data: Partial<NotaCredito>, @Req() req: any) {
    return this.service.createNotaCredito(req.user.empresa_id, data);
  }

  @Get('edad')
  getEdadCartera(@Req() req: any) {
    return this.service.getEdadCartera(req.user.empresa_id);
  }
}
