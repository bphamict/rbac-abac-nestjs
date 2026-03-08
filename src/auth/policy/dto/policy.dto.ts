import { ApiProperty } from '@nestjs/swagger';
import { Effect } from '../enums/effect.enum';
import { PolicyRuleDto } from './policy-rule.dto';

export class PolicyDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty({ nullable: true })
  description: string | null;

  @ApiProperty({ enum: Effect })
  effect: Effect;

  @ApiProperty({ type: () => PolicyRuleDto, isArray: true })
  rules: PolicyRuleDto[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
