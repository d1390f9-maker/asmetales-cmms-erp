import { IsString, IsEmail, IsOptional, IsUUID, MinLength, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUsuarioDto {
  @ApiProperty() @IsString() nombre: string;
  @ApiProperty() @IsEmail() email: string;
  @ApiProperty() @IsString() @MinLength(6) password: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() rol_id?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() telefono?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() cargo?: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() cliente_id?: string;
  empresa_id?: string;
}

export class UpdateUsuarioDto {
  @IsString() @IsOptional() nombre?: string;
  @IsEmail() @IsOptional() email?: string;
  @IsString() @MinLength(6) @IsOptional() password?: string;
  @IsUUID() @IsOptional() rol_id?: string;
  @IsString() @IsOptional() telefono?: string;
  @IsString() @IsOptional() cargo?: string;
  @IsBoolean() @IsOptional() activo?: boolean;
  @IsUUID() @IsOptional() cliente_id?: string;
}
