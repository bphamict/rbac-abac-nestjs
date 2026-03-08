import { ApiProperty } from '@nestjs/swagger';

export class PolicyRuleDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  policyId: number;

  @ApiProperty()
  action: string;

  @ApiProperty()
  subject: string;

  @ApiProperty()
  conditions: Record<string, unknown>;

  @ApiProperty({ type: [String], nullable: true })
  fields: string[] | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
