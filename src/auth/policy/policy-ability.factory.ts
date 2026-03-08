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
import { Operator } from './enums/operator.enum';

export type PolicyAbility = AnyMongoAbility;

const OPERATOR_MAP: Record<Operator, string> = {
  [Operator.Eq]: '$eq',
  [Operator.Ne]: '$ne',
  [Operator.Gt]: '$gt',
  [Operator.Gte]: '$gte',
  [Operator.Lt]: '$lt',
  [Operator.Lte]: '$lte',
  [Operator.In]: '$in',
  [Operator.Nin]: '$nin',
};

@Injectable()
export class PolicyAbilityFactory {
  build(policies: Policy[]): PolicyAbility {
    const { can, cannot, build } = new AbilityBuilder(createMongoAbility);

    for (const policy of policies) {
      const conditions: Record<string, unknown> = {};

      for (const rule of policy.rules) {
        const mongoOp = OPERATOR_MAP[rule.operator];
        const field = rule.attribute.startsWith('user.')
          ? rule.attribute.slice(5)
          : rule.attribute;

        const rawValue = rule.value;
        const value =
          mongoOp === '$in' || mongoOp === '$nin'
            ? rawValue.split(',').map((v) => v.trim())
            : rawValue.trim();

        conditions[field] = { [mongoOp]: value };
      }

      if (policy.effect === Effect.Allow) {
        can('access', 'context', conditions);
      } else {
        cannot('access', 'context', conditions);
      }
    }

    return build();
  }

  wrapContext(user: JwtPayload): JwtPayload & ForcedSubject<'context'> {
    return subject('context', user);
  }
}
