import { ApiProperty } from '@nestjs/swagger';
import { Operator } from '../enums/operator.enum';

export class PolicyRuleDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  policyId: number;

  @ApiProperty()
  attribute: string;

  @ApiProperty({ enum: Operator })
  operator: Operator;

  @ApiProperty()
  value: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
