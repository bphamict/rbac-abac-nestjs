import { Operator } from '../enums/operator.enum';

export class PolicyRuleDto {
  id: number;
  policyId: number;
  attribute: string;
  operator: Operator;
  value: string;
  createdAt: Date;
  updatedAt: Date;
}
