import { IsUUID, IsNotEmpty, IsNumber, Min, IsDateString, IsOptional, IsString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDetalleInspeccionDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  categoria: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  punto_inspeccion: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  estado?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  observacion?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  foto_url?: string;

  @ApiPropertyOptional()
  @IsOptional()
  requiere_accion?: boolean;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  accion_recomendada?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  orden?: number;
}

export class CreateInspeccionDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  activo_id: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  cliente_id?: string;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  fecha_inspeccion?: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  horas_equipo: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  inspector?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  observaciones_generales?: string;

  @ApiPropertyOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetalleInspeccionDto)
  @IsOptional()
  detalles?: CreateDetalleInspeccionDto[];
}

export class UpdateEstadoDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  estado: string;
}
