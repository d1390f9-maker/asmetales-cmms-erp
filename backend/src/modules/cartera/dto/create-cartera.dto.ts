import { IsString, IsOptional, IsNumber, IsUUID, IsIn, IsInt } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRecaudoDto {
  @ApiProperty()
  @IsUUID()
  factura_id: string;

  @ApiProperty({ example: '2026-12-22' })
  @IsString()
  fecha: string;

  @ApiProperty({ example: 20230000 })
  @IsNumber()
  valor: number;

  @ApiProperty({ enum: ['transferencia', 'cheque', 'efectivo', 'tarjeta'] })
  @IsIn(['transferencia', 'cheque', 'efectivo', 'tarjeta'])
  medio_pago: string;

  @ApiPropertyOptional({ example: 'TRF-789012' })
  @IsOptional()
  @IsString()
  referencia_pago?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  numero?: number;
}

export class CreateNotaCreditoDto {
  @ApiProperty()
  @IsUUID()
  factura_id: string;

  @ApiProperty({ example: '2026-12-22' })
  @IsString()
  fecha: string;

  @ApiProperty({ example: 5000000 })
  @IsNumber()
  valor: number;

  @ApiProperty({ example: 'Descuento por pronto pago' })
  @IsString()
  motivo: string;

  @ApiPropertyOptional({ example: 'NC-000001' })
  @IsOptional()
  @IsString()
  numero?: string;
}
