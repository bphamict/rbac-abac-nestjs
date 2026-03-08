import { RoleDto } from '../../auth/role/dto/role.dto';

export class UserDto {
  id: string;
  fullName: string;
  username: string;
  email: string;
  roles: RoleDto[];
  createdAt: Date;
  updatedAt: Date;
}
