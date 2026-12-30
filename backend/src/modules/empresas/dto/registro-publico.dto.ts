import { IsString, IsOptional, IsEmail, IsIn, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegistroPublicoDto {
  @ApiProperty({ example: 'Mi Empresa S.A.S.' })
  @IsString()
  @MaxLength(200)
  nombre_empresa: string;

  @ApiProperty({ example: 'CO' })
  @IsString()
  @IsIn(['CO', 'MX', 'BR', 'CL', 'PE', 'AR', 'EC', 'UY', 'CR', 'GT', 'BO', 'PY', 'DO', 'PA', 'JM', 'TT', 'HT', 'SR'])
  pais: string;

  @ApiProperty({ example: 'cmms_starter' })
  @IsString()
  @IsIn(['cmms_starter', 'erp_core', 'industrial_pro', 'enterprise_ia'])
  plan: string;

  @ApiProperty({ example: 'pyme' })
  @IsString()
  @IsIn(['micro', 'pyme', 'mediana', 'grande'])
  tamano: string;

  @ApiProperty({ example: 'metalmecánica', required: false })
  @IsString()
  @IsOptional()
  sector?: string;

  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  @MaxLength(100)
  nombre_admin: string;

  @ApiProperty({ example: 'admin@miempresa.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'MiPassword123*' })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}
