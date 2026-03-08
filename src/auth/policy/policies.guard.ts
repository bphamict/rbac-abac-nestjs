import { subject } from '@casl/ability';
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ClsService } from 'nestjs-cls';
import { AppClsStore } from '../../cls.store';
import { POLICIES_KEY } from './check-policies.decorator';
import { PolicyAbilityFactory } from './policy-ability.factory';
import { PolicyService } from './policy.service';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly cls: ClsService<AppClsStore>,
    private readonly policyAbilityFactory: PolicyAbilityFactory,
    private readonly policyService: PolicyService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const policyNames = this.reflector.getAllAndOverride<string[]>(
      POLICIES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!policyNames || policyNames.length === 0) {
      return true;
    }

    const policies = await this.policyService.findByNames(policyNames);
    const ability = this.policyAbilityFactory.build(policies);
    const userRules = ability.rules.filter((rule) => rule.subject === 'User');

    if (userRules.length > 0) {
      for (const rule of userRules) {
        if (
          !ability.can(
            rule.action as string,
            subject('User', this.cls.get('user')),
          )
        ) {
          throw new ForbiddenException('Insufficient permissions');
        }
      }
    }

    this.cls.set('ability', ability);

    return true;
  }
}
