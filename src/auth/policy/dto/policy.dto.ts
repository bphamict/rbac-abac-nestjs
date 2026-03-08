import { Effect } from '../enums/effect.enum';
import { PolicyRuleDto } from './policy-rule.dto';

export class PolicyDto {
  id: number;
  name: string;
  description: string | null;
  effect: Effect;
  rules: PolicyRuleDto[];
  createdAt: Date;
  updatedAt: Date;
}
