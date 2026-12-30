import { IsString, IsOptional, IsEmail, IsIn, IsBoolean, IsArray, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTenantDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  razon_social?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  nombre_comercial?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  nit?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  pais_principal?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  idioma_default?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  moneda_reporte?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  plantilla_sector?: string;

  @ApiProperty({ required: false })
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

export class CambiarPlanDto {
  @ApiProperty({ example: 'industrial_pro' })
  @IsString()
  @IsIn(['cmms_starter', 'erp_core', 'industrial_pro', 'enterprise_ia'])
  plan_clave: string;

  @ApiProperty({ example: 'mediana', required: false })
  @IsString()
  @IsIn(['micro', 'pyme', 'mediana', 'grande'])
  @IsOptional()
  tamano_clave?: string;
}

export class ToggleActivoDto {
  @ApiProperty({ example: true })
  @IsBoolean()
  activa: boolean;
}

export class ExtenderTrialDto {
  @ApiProperty({ example: 30 })
  dias: number;
}

export class AgregarModulosExtrasDto {
  @ApiProperty({ example: ['llantas', 'pmo'] })
  @IsArray()
  @IsString({ each: true })
  modulos: string[];
}

export class CambiarEstadoSuscripcionDto {
  @ApiProperty({ example: 'activa' })
  @IsString()
  @IsIn(['trial', 'activa', 'suspendida', 'cancelada', 'gracia'])
  estado: string;
}

export class CambiarTamanoDto {
  @ApiProperty({ example: 'pyme' })
  @IsString()
  @IsIn(['micro', 'pyme', 'mediana', 'grande'])
  tamano_clave: string;
}
