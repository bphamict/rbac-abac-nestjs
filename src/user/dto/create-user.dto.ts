import { Role } from '../../role/role.enum';

export class CreateUserDto {
  fullName: string;
  username: string;
  email: string;
  password: string;
  roles?: Role[];
}
