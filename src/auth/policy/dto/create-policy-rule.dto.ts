import { OmitType } from '@nestjs/swagger';
import { PolicyRuleDto } from './policy-rule.dto';

export class CreatePolicyRuleDto extends OmitType(PolicyRuleDto, [
  'id',
] as const) {}
