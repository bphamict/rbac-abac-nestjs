import { OmitType } from '@nestjs/swagger';
import { PolicyDto } from './policy.dto';

export class CreatePolicyDto extends OmitType(PolicyDto, [
  'id',
  'createdAt',
] as const) {}
