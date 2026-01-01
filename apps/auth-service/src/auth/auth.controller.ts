import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Headers,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { Role } from './roles.enum';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(
    @Body() body: { email: string },
    @Headers('x-gateway') gateway: string,
  ) {
    if (gateway !== 'api-gateway') {
      throw new UnauthorizedException();
    }
    return this.authService.login(body.email);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.DOCTOR)
  getProfile(@Headers('x-gateway') gateway: string) {
    if (gateway !== 'api-gateway') {
      throw new UnauthorizedException();
    }
    return { message: 'You are authorized' };
  }
}
