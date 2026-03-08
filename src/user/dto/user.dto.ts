import { Role } from '../../role/role.enum';

export class UserDto {
  id: number;
  fullName: string;
  username: string;
  email: string;
  roles: Role[];
  createdAt: Date;
  updatedAt: Date;
}
