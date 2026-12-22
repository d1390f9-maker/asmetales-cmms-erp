import { IsString, IsOptional, IsNumber, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCuentaBancariaDto {
  @ApiProperty({ example: 'Bancolombia' })
  @IsString()
  banco: string;

  @ApiProperty({ enum: ['corriente', 'ahorros'] })
  @IsIn(['corriente', 'ahorros'])
  tipo_cuenta: string;

  @ApiProperty({ example: '069-287654-32' })
  @IsString()
  numero_cuenta: string;

  @ApiPropertyOptional({ example: 'Asmetales Ingeniería S.A.S.' })
  @IsOptional()
  @IsString()
  titular?: string;

  @ApiPropertyOptional({ example: 187500000 })
  @IsOptional()
  @IsNumber()
  saldo?: number;
}

export class CreateMovimientoBancarioDto {
  @ApiProperty({ example: 'uuid-cuenta' })
  @IsString()
  cuenta_id: string;

  @ApiProperty({ enum: ['ingreso', 'egreso', 'transferencia', 'nota_debito', 'nota_credito'] })
  @IsIn(['ingreso', 'egreso', 'transferencia', 'nota_debito', 'nota_credito'])
  tipo: string;

  @ApiProperty({ example: 5000000 })
  @IsNumber()
  valor: number;

  @ApiProperty({ example: '2026-12-22' })
  @IsString()
  fecha: string;

  @ApiPropertyOptional({ example: 'Pago factura FV-001' })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiPropertyOptional({ example: 'TRF-123456' })
  @IsOptional()
  @IsString()
  referencia?: string;
}
