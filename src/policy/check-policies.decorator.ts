import { SetMetadata } from '@nestjs/common';
import { Action } from './action.enum';
import { Resource } from './resource.enum';

export interface PolicyRequirement {
  action: Action;
  resource: Resource;
}

export const CHECK_POLICIES_KEY = 'check_policies';
export const CheckPolicies = (...requirements: PolicyRequirement[]) =>
  SetMetadata(CHECK_POLICIES_KEY, requirements);
