import { IsOptional, IsString, MaxLength, Matches } from 'class-validator';

export class UpdateBrandingDto {
  @IsOptional()
  @IsString()
  @MaxLength(500)
  logo_url?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  favicon_url?: string;

  @IsOptional()
  @IsString()
  @Matches(/^#[0-9a-fA-F]{6}$/, { message: 'Color primario debe ser hex (#RRGGBB)' })
  color_primario?: string;

  @IsOptional()
  @IsString()
  @Matches(/^#[0-9a-fA-F]{6}$/, { message: 'Color secundario debe ser hex (#RRGGBB)' })
  color_secundario?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nombre_app?: string;
}
