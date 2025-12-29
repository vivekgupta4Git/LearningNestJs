import { Injectable } from '@nestjs/common';
//import * as bcrypt from 'bcryptjs';
import { Role } from '../auth/roles.enum';

@Injectable()
export class UsersService {
  private users = [
    {
      id: '1',
      email: 'admin@hospital.com',
      roles: [Role.ADMIN],
    },
    {
      id: '2',
      email: 'doctor@hospital.com',
      roles: [Role.DOCTOR],
    },
  ];

  findByEmail(email: string) {
    return this.users.find((u) => u.email === email);
  }
}
