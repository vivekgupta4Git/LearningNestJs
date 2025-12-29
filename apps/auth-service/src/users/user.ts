import { Role } from '../auth/roles.enum';

export interface User {
  id: number;
  name: string;
  role: Role;
}
//Sample User
// Create user objects
export const adminUser: User = {
  id: 1,
  name: 'Alice',
  role: Role.ADMIN,
};

export const doctorUser: User = {
  id: 2,
  name: 'Bob',
  role: Role.DOCTOR,
};

function displayUserPermissions(user: User): void {
  switch (user.role) {
    case Role.ADMIN:
      console.log(`${user.name} has full administrative access.`);
      break;
    case Role.DOCTOR:
      break;
    case Role.NURSE:
      console.log(`${user.name} can update patient charts.`);
      break;
    case Role.RECEPTIONIST:
      console.log(`${user.name} can schedule appointments.`);
      break;
    default:
      console.log(`${user.name} has unknown permissions.`);
  }
}

displayUserPermissions(adminUser);
displayUserPermissions(doctorUser);
