import { OmitType } from '@nestjs/mapped-types';
import { PolicyRuleDto } from './policy-rule.dto';

export class CreatePolicyRuleDto extends OmitType(PolicyRuleDto, [
  'id',
] as const) {}
