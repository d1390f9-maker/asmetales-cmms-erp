import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TwoFactorController } from './two-factor.controller';
import { SessionsController } from './sessions.controller';
import { PasswordResetController } from './password-reset.controller';
import { PreferencesController } from './preferences.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { Usuario } from '../usuarios/usuario.entity';
import { UserSession } from './session.entity';
import { UserPreferences } from './user-preferences.entity';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      useFactory: () => {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
          throw new Error(
            'JWT_SECRET env var is required. Set it in .env before starting the app.',
          );
        }
        return { secret, signOptions: { expiresIn: '8h' } };
      },
    }),
    TypeOrmModule.forFeature([Usuario, UserSession, UserPreferences]),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController, TwoFactorController, SessionsController, PasswordResetController, PreferencesController],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
