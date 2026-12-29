import { IsString, IsOptional, IsArray, IsNumber, IsBoolean, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePlanDto {
  @ApiProperty() @IsString() nombre: string;
  @ApiProperty() @IsString() clave: string;
  @ApiPropertyOptional() @IsOptional() @IsString() descripcion?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() precio_licencia?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() precio_implementacion?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() precio_suscripcion_mensual?: number;
  @ApiPropertyOptional() @IsOptional() @IsArray() modulos_incluidos?: string[];
  @ApiPropertyOptional() @IsOptional() @IsNumber() max_usuarios?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() max_activos?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() orden?: number;
}

export class UpdatePlanDto {
  @ApiPropertyOptional() @IsOptional() @IsString() nombre?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() descripcion?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() precio_licencia?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() precio_implementacion?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() precio_suscripcion_mensual?: number;
  @ApiPropertyOptional() @IsOptional() @IsArray() modulos_incluidos?: string[];
  @ApiPropertyOptional() @IsOptional() @IsNumber() max_usuarios?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() max_activos?: number;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() activo?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsNumber() orden?: number;
}

export class CreateSuscripcionDto {
  @ApiProperty() @IsString() empresa_id: string;
  @ApiProperty() @IsString() plan_id: string;
  @ApiProperty() @IsDateString() fecha_inicio: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha_fin?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() monto_mensual?: number;
  @ApiPropertyOptional() @IsOptional() @IsArray() modulos_adicionales?: string[];
}

export class UpdateSuscripcionDto {
  @ApiPropertyOptional() @IsOptional() @IsString() estado?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha_fin?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha_proximo_pago?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() monto_mensual?: number;
  @ApiPropertyOptional() @IsOptional() @IsArray() modulos_adicionales?: string[];
}
