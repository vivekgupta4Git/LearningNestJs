import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { Payload } from '../decorators/payload';
@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
  ) {}

  login(email: string) {
    const user = this.usersService.findByEmail(email);
    if (!user) {
      throw new Error('User not found');
    }
    const payload: Payload = {
      sub: user.id,
      roles: user.roles,
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
