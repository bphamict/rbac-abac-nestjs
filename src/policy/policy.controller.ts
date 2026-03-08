import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { PolicyService } from './policy.service';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { PolicyResponseDto } from './dto/policy-response.dto';
import { Roles } from '../role/roles.decorator';
import { Role } from '../role/role.enum';

@Roles(Role.Admin)
@Controller('policies')
export class PolicyController {
  constructor(private readonly policyService: PolicyService) {}

  @Post()
  create(@Body() dto: CreatePolicyDto): Promise<PolicyResponseDto> {
    return this.policyService.create(dto);
  }

  @Get()
  findAll(
    @Query('subjectId') subjectId?: string,
  ): Promise<PolicyResponseDto[]> {
    if (subjectId) {
      return this.policyService.findBySubject(+subjectId);
    }
    return this.policyService.findAll();
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.policyService.remove(+id);
  }
}
