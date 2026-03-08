import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { PoliciesGuard } from './policies.guard';

export const POLICIES_KEY = 'policies';

export const CheckPolicies = (...policyNames: string[]) =>
  applyDecorators(
    SetMetadata(POLICIES_KEY, policyNames),
    UseGuards(PoliciesGuard),
  );
