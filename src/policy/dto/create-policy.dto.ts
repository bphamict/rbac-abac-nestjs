import { OmitType } from '@nestjs/mapped-types';
import { PolicyDto } from './policy.dto';

export class CreatePolicyDto extends OmitType(PolicyDto, ['id'] as const) {}
