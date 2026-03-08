import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { Action } from './enums/action.enum';
import { Resource } from './enums/resource.enum';
import { PoliciesGuard } from './policies.guard';

export interface PolicyRequirement {
  action: Action;
  resource: Resource;
}

export const CHECK_POLICIES_KEY = 'check_policies';
export const CheckPolicies = (...requirements: PolicyRequirement[]) =>
  applyDecorators(
    SetMetadata(CHECK_POLICIES_KEY, requirements),
    UseGuards(PoliciesGuard),
  );
