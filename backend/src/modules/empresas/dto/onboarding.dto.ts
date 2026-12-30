import { IsString, IsOptional, IsEmail, IsIn, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class OnboardingDto {
  @ApiProperty({ example: 'Empresa Demo S.A.S.' })
  @IsString()
  razon_social: string;

  @ApiProperty({ example: 'Empresa Demo', required: false })
  @IsString()
  @IsOptional()
  nombre_comercial?: string;

  @ApiProperty({ example: '900999888-1', required: false })
  @IsString()
  @IsOptional()
  nit?: string;

  @ApiProperty({ example: 'CO', required: false })
  @IsString()
  @IsOptional()
  pais_principal?: string;

  @ApiProperty({ example: 'es-CO', required: false })
  @IsString()
  @IsOptional()
  idioma_default?: string;

  @ApiProperty({ example: 'COP', required: false })
  @IsString()
  @IsOptional()
  moneda_reporte?: string;

  @ApiProperty({ example: 'compostaje', required: false })
  @IsString()
  @IsOptional()
  plantilla_sector?: string;

  @ApiProperty({ example: 'cmms_starter' })
  @IsString()
  @IsIn(['cmms_starter', 'erp_core', 'industrial_pro', 'enterprise_ia'])
  plan_clave: string;

  @ApiProperty({ example: 'pyme' })
  @IsString()
  @IsIn(['micro', 'pyme', 'mediana', 'grande'])
  tamano_clave: string;

  @ApiProperty({ example: 'admin@demo.com' })
  @IsEmail()
  admin_email: string;

  @ApiProperty({ example: 'Juan Admin' })
  @IsString()
  admin_nombre: string;

  @ApiProperty({ example: 'TempPass123*' })
  @IsString()
  @MinLength(8)
  admin_password: string;

  @ApiProperty({ example: 'Bogotá', required: false })
  @IsString()
  @IsOptional()
  ciudad?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  direccion?: string;

  @ApiProperty({ required: false })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  telefono?: string;
}
