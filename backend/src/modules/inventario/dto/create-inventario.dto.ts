import { IsString, IsOptional, IsNumber, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInventarioDto {
  @ApiProperty() @IsUUID() producto_id: string;
  @ApiProperty({ required: false, default: 'Principal' }) @IsString() @IsOptional() bodega?: string;
  @ApiProperty({ default: 0 }) @IsNumber() cantidad: number;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() stock_minimo?: number;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() stock_maximo?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() ubicacion?: string;
  empresa_id?: string;
}
export class CreateMovimientoDto {
  @ApiProperty() @IsUUID() producto_id: string;
  @ApiProperty({ example: 'entrada' }) @IsString() tipo: string;
  @ApiProperty() @IsNumber() cantidad: number;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() costo_unitario?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() referencia?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() observaciones?: string;
  empresa_id?: string;
}
