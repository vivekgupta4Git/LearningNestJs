import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Request } from 'express';

interface AuthUser {
  userId: string;
  roles: string[];
}
export interface AuthenticatedRequest extends Request {
  user: AuthUser;
}
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles) return true;
    if (context.getType() == 'http') {
      const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
      console.log('USER FROM JWT:', request.user);
      const user = request.user;
      return requiredRoles.some((role) => user.roles.includes(role));
    }
    return false;
  }
}
