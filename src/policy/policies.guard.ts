import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ClsService } from 'nestjs-cls';
import { AppClsStore } from '../cls.store';
import {
  CHECK_POLICIES_KEY,
  PolicyRequirement,
} from './check-policies.decorator';
import { PolicyService } from './policy.service';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly policyService: PolicyService,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requirements = this.reflector.getAllAndOverride<PolicyRequirement[]>(
      CHECK_POLICIES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requirements || requirements.length === 0) {
      return true;
    }

    const user = this.cls.get('user');

    for (const requirement of requirements) {
      const allowed = await this.policyService.can(
        user.sub,
        requirement.action,
        requirement.resource,
      );
      if (!allowed) {
        throw new ForbiddenException(
          `Not allowed to ${requirement.action} ${requirement.resource}`,
        );
      }
    }

    return true;
  }
}
