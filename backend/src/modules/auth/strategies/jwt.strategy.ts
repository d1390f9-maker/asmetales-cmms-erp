import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

export interface JwtPayload {
  sub: string;
  email: string;
  empresa_id: string;
  rol: string | null;
  rol_id: string | null;
  es_super_admin: boolean;
  cliente_id?: string | null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error(
        'JWT_SECRET env var is required. Set it in .env before starting the app.',
      );
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  validate(payload: JwtPayload) {
    return {
      id: payload.sub,
      email: payload.email,
      empresa_id: payload.empresa_id,
      rol: payload.rol,
      rol_id: payload.rol_id || null,
      es_super_admin: payload.es_super_admin ?? false,
      cliente_id: payload.cliente_id || null,
    };
  }
}
