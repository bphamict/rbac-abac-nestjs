import { ClsStore } from 'nestjs-cls';
import { Role } from './role/enums/role.enum';

export interface JwtPayload {
  sub: number;
  username: string;
  roles: Role[];
}

export interface AppClsStore extends ClsStore {
  user: JwtPayload;
}
