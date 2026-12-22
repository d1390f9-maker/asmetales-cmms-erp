import { IsString, IsOptional, IsArray, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRolDto {
  @ApiProperty({ example: 'Supervisor' }) @IsString() nombre: string;
  @ApiProperty({ example: 'Supervisión de operaciones y equipos', required: false })
  @IsString() @IsOptional() descripcion?: string;
  @ApiProperty({ example: '#3b82f6', required: false })
  @IsString() @IsOptional() color?: string;
  @ApiProperty({ example: ['activos:ver', 'activos:crear', 'ot:ver'] })
  @IsArray() @IsOptional() permisos?: string[];
  @IsBoolean() @IsOptional() es_predefinido?: boolean;
  empresa_id?: string;
}

export class UpdateRolDto {
  @IsString() @IsOptional() nombre?: string;
  @IsString() @IsOptional() descripcion?: string;
  @IsString() @IsOptional() color?: string;
  @IsArray() @IsOptional() permisos?: string[];
}
