import { IsString, IsOptional, IsUUID, IsDateString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOcClienteDto {
  @ApiProperty() @IsUUID() cliente_id: string;
  @ApiProperty() @IsDateString() fecha: string;
  @ApiProperty({ required: false }) @IsDateString() @IsOptional() fecha_asignacion?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() moneda?: string;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() trm?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() cotizacion_ref?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() estado?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() observaciones?: string;
  empresa_id?: string;
}

export class UpdateOcClienteDto {
  @IsString() @IsOptional() estado?: string;
  @IsString() @IsOptional() observaciones?: string;
  @IsNumber() @IsOptional() subtotal?: number;
  @IsNumber() @IsOptional() iva?: number;
  @IsNumber() @IsOptional() total?: number;
}
