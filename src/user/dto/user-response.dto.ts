import { Role } from '../../role/role.enum';

export class UserResponseDto {
  id: number;
  fullName: string;
  username: string;
  email: string;
  roles: Role[];
}
