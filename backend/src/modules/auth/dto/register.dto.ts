import { IsEmail, IsString, MinLength, IsUUID, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'Diego Gonzalez' })
  @IsString()
  nombre: string;

  @ApiProperty({ example: 'admin@asmetales.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  empresa_id?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  cargo?: string;
}
