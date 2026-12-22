import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClienteDto {
  @ApiProperty() @IsString() nombre: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() nit?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() contacto?: string;
  @ApiProperty({ required: false }) @IsEmail() @IsOptional() email?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() telefono?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() direccion?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() ciudad?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() pais?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() tipo_documento?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() regimen_tributario?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() responsabilidades_dian?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() actividad_economica?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() departamento?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() nombre_corto?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() forma_pago?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() observaciones?: string;
  empresa_id?: string;
}

export class UpdateClienteDto {
  @IsString() @IsOptional() nombre?: string;
  @IsString() @IsOptional() nit?: string;
  @IsString() @IsOptional() contacto?: string;
  @IsEmail() @IsOptional() email?: string;
  @IsString() @IsOptional() telefono?: string;
  @IsString() @IsOptional() direccion?: string;
  @IsString() @IsOptional() ciudad?: string;
  @IsString() @IsOptional() pais?: string;
  @IsString() @IsOptional() tipo_documento?: string;
  @IsString() @IsOptional() regimen_tributario?: string;
  @IsString() @IsOptional() responsabilidades_dian?: string;
  @IsString() @IsOptional() actividad_economica?: string;
  @IsString() @IsOptional() observaciones?: string;
}
