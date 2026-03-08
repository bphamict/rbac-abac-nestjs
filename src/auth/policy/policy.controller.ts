import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { Role } from '../role/enums/role.enum';
import { Roles } from '../role/roles.decorator';
import { CreatePolicyRuleDto } from './dto/create-policy-rule.dto';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { PolicyRuleDto } from './dto/policy-rule.dto';
import { PolicyDto } from './dto/policy.dto';
import { PolicyService } from './policy.service';

@Roles(Role.Admin)
@Controller('policies')
export class PolicyController {
  constructor(private readonly policyService: PolicyService) {}

  @Post()
  create(@Body() dto: CreatePolicyDto): Promise<PolicyDto> {
    return this.policyService.create(dto);
  }

  @Get()
  findAll(): Promise<PolicyDto[]> {
    return this.policyService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<PolicyDto> {
    return this.policyService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.policyService.remove(+id);
  }

  // policy_rules

  @Post(':id/rules')
  addRule(
    @Param('id') id: string,
    @Body() dto: CreatePolicyRuleDto,
  ): Promise<PolicyRuleDto> {
    return this.policyService.addRule(+id, dto);
  }

  @Delete(':id/rules/:ruleId')
  removeRule(
    @Param('id') id: string,
    @Param('ruleId') ruleId: string,
  ): Promise<void> {
    return this.policyService.removeRule(+id, +ruleId);
  }
}
