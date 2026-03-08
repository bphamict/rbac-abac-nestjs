import {
  AbilityBuilder,
  AnyMongoAbility,
  createMongoAbility,
  ForcedSubject,
  subject,
} from '@casl/ability';
import { Injectable } from '@nestjs/common';
import { JwtPayload } from '../../cls.store';
import { Policy } from './entities/policy.entity';
import { Effect } from './enums/effect.enum';

export type PolicyAbility = AnyMongoAbility;

@Injectable()
export class PolicyAbilityFactory {
  build(policies: Policy[]): PolicyAbility {
    const { can, cannot, build } = new AbilityBuilder(createMongoAbility);

    for (const policy of policies) {
      for (const rule of policy.rules) {
        if (policy.effect === Effect.Allow) {
          can(
            rule.action,
            rule.subject,
            rule.fields ?? undefined,
            rule.conditions,
          );
        } else {
          cannot(
            rule.action,
            rule.subject,
            rule.fields ?? undefined,
            rule.conditions,
          );
        }
      }
    }

    return build();
  }

  wrapUser(user: JwtPayload): JwtPayload & ForcedSubject<'user'> {
    return subject('user', user);
  }
}
