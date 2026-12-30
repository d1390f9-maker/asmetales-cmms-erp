import { IsString, IsOptional, IsNumber, IsUUID, IsIn, IsInt, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateFacturaDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  cliente_id?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  proveedor_id?: string;

  @ApiPropertyOptional({ default: 'venta' })
  @IsOptional()
  @IsString()
  tipo_documento?: string;

  @ApiProperty({ enum: ['venta', 'exportacion'] })
  @IsIn(['venta', 'exportacion'])
  tipo: string;

  @ApiProperty({ example: '2026-12-22' })
  @IsString()
  fecha: string;

  @ApiPropertyOptional({ example: '2027-01-21' })
  @IsOptional()
  @IsString()
  fecha_vencimiento?: string;

  @ApiPropertyOptional({ example: 30 })
  @IsOptional()
  @IsInt()
  @Min(0)
  dias_credito?: number;

  @ApiPropertyOptional({ enum: ['credito', 'contado'] })
  @IsOptional()
  @IsIn(['credito', 'contado'])
  forma_pago?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({ example: 17000000 })
  @IsNumber()
  subtotal: number;

  @ApiPropertyOptional({ example: 19 })
  @IsOptional()
  @IsNumber()
  iva_porcentaje?: number;

  @ApiPropertyOptional({ example: 4 })
  @IsOptional()
  @IsNumber()
  retefuente_porcentaje?: number;

  @ApiPropertyOptional({ example: 15 })
  @IsOptional()
  @IsNumber()
  reteiva_porcentaje?: number;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsNumber()
  reteica_porcentaje?: number;

  @ApiPropertyOptional({ example: 'COP' })
  @IsOptional()
  @IsString()
  moneda_codigo?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber()
  tasa_cambio?: number;
}

export class CreateDetalleFacturaDto {
  @ApiProperty()
  @IsUUID()
  factura_id: string;

  @ApiProperty({ example: 'Servicio de mantenimiento preventivo volteadora A55' })
  @IsString()
  descripcion: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  cantidad: number;

  @ApiProperty({ example: 8500000 })
  @IsNumber()
  valor_unitario: number;
}

export class CreateResolucionDianDto {
  @ApiProperty({ example: '18764098765432' })
  @IsString()
  numero_resolucion: string;

  @ApiProperty({ example: '2026-01-15' })
  @IsString()
  fecha_resolucion: string;

  @ApiProperty({ example: 'FV' })
  @IsString()
  prefijo: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  rango_inicio: number;

  @ApiProperty({ example: 5000 })
  @IsInt()
  rango_fin: number;

  @ApiPropertyOptional({ example: '2028-01-15' })
  @IsOptional()
  @IsString()
  fecha_vigencia?: string;
}
