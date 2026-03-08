import { ClsStore } from 'nestjs-cls';

export interface JwtPayload {
  sub: string;
  username: string;
  roles: string[];
}

export interface AppClsStore extends ClsStore {
  user: JwtPayload;
}
