import { IsString, IsOptional, IsUUID, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFallaDto {
  @ApiProperty() @IsUUID() activo_id: string;
  @ApiProperty() @IsDateString() fecha: string;
  @ApiProperty() @IsString() descripcion: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() componente?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() modo_falla?: string;
  @ApiProperty({ default: 'media' }) @IsString() @IsOptional() severidad?: string;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() tiempo_parada_horas?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() causa_raiz?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() accion_correctiva?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() reportado_por?: string;
  @IsUUID() @IsOptional() cliente_id?: string;
  empresa_id?: string;
}
