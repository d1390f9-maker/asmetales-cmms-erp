import { IsString, IsOptional, IsNumber, IsUUID, IsIn, IsInt, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrdenCompraDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  proveedor_id?: string;

  @ApiProperty({ example: '2026-12-22' })
  @IsString()
  fecha: string;

  @ApiPropertyOptional({ example: '2027-01-05' })
  @IsOptional()
  @IsString()
  fecha_entrega_esperada?: string;

  @ApiPropertyOptional({ enum: ['credito', 'contado', 'anticipado'] })
  @IsOptional()
  @IsIn(['credito', 'contado', 'anticipado'])
  forma_pago?: string;

  @ApiPropertyOptional({ example: 30 })
  @IsOptional()
  @IsInt()
  @Min(0)
  dias_credito?: number;

  @ApiProperty({ example: 15000000 })
  @IsNumber()
  subtotal: number;

  @ApiPropertyOptional({ example: 19 })
  @IsOptional()
  @IsNumber()
  iva_porcentaje?: number;

  @ApiPropertyOptional({ example: 'COP' })
  @IsOptional()
  @IsString()
  moneda_codigo?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber()
  tasa_cambio?: number;
}

export class CreateDetalleOrdenCompraDto {
  @ApiProperty()
  @IsUUID()
  orden_id: string;

  @ApiProperty({ example: 'Repuesto tambor volteadora A55' })
  @IsString()
  descripcion: string;

  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  cantidad: number;

  @ApiProperty({ example: 3500000 })
  @IsNumber()
  valor_unitario: number;
}
