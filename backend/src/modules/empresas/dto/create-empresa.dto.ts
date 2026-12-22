import { IsString, IsOptional, IsEmail, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEmpresaDto {
  @ApiProperty({ example: '900123456-1' })
  @IsString()
  nit: string;

  @ApiProperty({ example: 'Asmetales Ingeniería S.A.S.' })
  @IsString()
  razon_social: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  nombre_comercial?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  direccion?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  ciudad?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  departamento?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  telefono?: string;

  @ApiProperty({ required: false })
  @IsEmail()
  @IsOptional()
  email?: string;
}

export class UpdateEmpresaDto {
  @IsString() @IsOptional() razon_social?: string;
  @IsString() @IsOptional() nombre_comercial?: string;
  @IsString() @IsOptional() direccion?: string;
  @IsString() @IsOptional() ciudad?: string;
  @IsString() @IsOptional() departamento?: string;
  @IsString() @IsOptional() telefono?: string;
  @IsEmail() @IsOptional() email?: string;
  @IsBoolean() @IsOptional() activa?: boolean;
}
