import { IsString, IsBoolean, IsOptional, IsUUID } from 'class-validator';

export class CreateCodigoServicioDto {
  @IsUUID() empresa_id: string;
  @IsString() codigo: string;
  @IsString() nombre: string;
  @IsString() categoria: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsBoolean() aplica_cmms?: boolean;
  @IsOptional() @IsBoolean() aplica_erp?: boolean;
}

export class UpdateCodigoServicioDto {
  @IsOptional() @IsString() codigo?: string;
  @IsOptional() @IsString() nombre?: string;
  @IsOptional() @IsString() categoria?: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsBoolean() aplica_cmms?: boolean;
  @IsOptional() @IsBoolean() aplica_erp?: boolean;
  @IsOptional() @IsBoolean() activo?: boolean;
}
