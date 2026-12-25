import { IsString, IsOptional, IsUUID, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePmDto {
  @ApiProperty() @IsUUID() activo_id: string;
  @ApiProperty() @IsString() nombre: string;
  @ApiProperty({ default: 'preventivo' }) @IsString() @IsOptional() tipo?: string;
  @ApiProperty() @IsNumber() frecuencia_valor: number;
  @ApiProperty({ default: 'dias' }) @IsString() @IsOptional() frecuencia_unidad?: string;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() frecuencia_horas?: number;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() costo_estimado?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() procedimiento?: string;
  @IsUUID() @IsOptional() cliente_id?: string;
  empresa_id?: string;
}
export class UpdatePmDto {
  @IsString() @IsOptional() nombre?: string;
  @IsNumber() @IsOptional() frecuencia_valor?: number;
  @IsString() @IsOptional() frecuencia_unidad?: string;
  @IsNumber() @IsOptional() frecuencia_horas?: number;
  @IsNumber() @IsOptional() costo_estimado?: number;
  @IsString() @IsOptional() procedimiento?: string;
  @IsDateString() @IsOptional() ultima_ejecucion?: string;
  @IsDateString() @IsOptional() proxima_ejecucion?: string;
  @IsString() @IsOptional() estado?: string;
}
