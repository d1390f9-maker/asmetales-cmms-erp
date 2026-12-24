import { IsString, IsOptional, IsUUID, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRemisionDto {
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() cliente_id?: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() proveedor_id?: string;
  @ApiProperty({ required: false, default: 'venta' }) @IsString() @IsOptional() tipo_documento?: string;
  @ApiProperty() @IsDateString() fecha: string;
  @ApiProperty({ required: false }) @IsDateString() @IsOptional() fecha_entrega?: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() oc_cliente_id?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() observaciones?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() guia_transporte?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() proveedor_transporte?: string;
  empresa_id?: string;
}

export class UpdateRemisionDto {
  @IsDateString() @IsOptional() fecha_entrega?: string;
  @IsString() @IsOptional() observaciones?: string;
  @IsString() @IsOptional() guia_transporte?: string;
  @IsString() @IsOptional() proveedor_transporte?: string;
}
