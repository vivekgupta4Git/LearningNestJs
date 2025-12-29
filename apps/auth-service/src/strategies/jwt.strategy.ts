import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Payload } from '../decorators/payload';
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: 'HOSPITAL_SECRET', // move to env later
    });
  }

  validate(payload: Payload) {
    return {
      userId: payload.sub,
      roles: payload.roles,
    };
  }
}
