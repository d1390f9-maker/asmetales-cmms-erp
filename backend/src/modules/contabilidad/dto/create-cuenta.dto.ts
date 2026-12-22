import { IsString, IsOptional, IsInt, IsBoolean, IsUUID, Min, Max, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCuentaContableDto {
  @ApiProperty({ example: '110505' })
  @IsString()
  codigo: string;

  @ApiProperty({ example: 'Caja general' })
  @IsString()
  nombre: string;

  @ApiProperty({ enum: ['activo', 'pasivo', 'patrimonio', 'ingreso', 'gasto', 'costo'] })
  @IsIn(['activo', 'pasivo', 'patrimonio', 'ingreso', 'gasto', 'costo'])
  tipo: string;

  @ApiProperty({ enum: ['debito', 'credito'] })
  @IsIn(['debito', 'credito'])
  naturaleza: string;

  @ApiPropertyOptional({ example: 'Efectivo' })
  @IsOptional()
  @IsString()
  grupo_niif?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  cuenta_padre_id?: string;

  @ApiProperty({ example: 4, minimum: 1, maximum: 6 })
  @IsInt()
  @Min(1)
  @Max(6)
  nivel: number;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  permite_movimiento?: boolean;
}

export class CreateAsientoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  numero: number;

  @ApiProperty({ example: '2026-12-22' })
  @IsString()
  fecha: string;

  @ApiProperty({ enum: ['diario', 'ajuste', 'cierre', 'apertura'] })
  @IsIn(['diario', 'ajuste', 'cierre', 'apertura'])
  tipo: string;

  @ApiProperty({ example: 'Registro de ventas del día' })
  @IsString()
  descripcion: string;

  @ApiPropertyOptional({ example: 'FV-001' })
  @IsOptional()
  @IsString()
  referencia?: string;
}

export class CreateMovimientoDto {
  @ApiProperty()
  @IsUUID()
  asiento_id: string;

  @ApiProperty()
  @IsUUID()
  cuenta_id: string;

  @ApiProperty({ example: 1000000 })
  debito: number;

  @ApiProperty({ example: 0 })
  credito: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  tercero_id?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  centro_costo?: string;
}
