import { IsString, IsOptional, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRolDto {
  @ApiProperty({ example: 'administrador' }) @IsString() nombre: string;
  @ApiProperty({ example: ['activos:ver', 'activos:crear', 'ot:ver'] })
  @IsArray() @IsOptional() permisos?: string[];
  empresa_id?: string;
}

export class UpdateRolDto {
  @IsString() @IsOptional() nombre?: string;
  @IsArray() @IsOptional() permisos?: string[];
}
