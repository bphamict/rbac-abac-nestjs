import { ClsStore } from 'nestjs-cls';
import { PolicyAbility } from './auth/policy/policy-ability.factory';

export interface JwtPayload {
  sub: string;
  username: string;
  roles: string[];
}

export interface AppClsStore extends ClsStore {
  user: JwtPayload;
  ability: PolicyAbility;
}
