import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth.decorator';
import { Role } from '../role/enums/role.enum';
import { Roles } from '../role/roles.decorator';
import { CreatePolicyRuleDto } from './dto/create-policy-rule.dto';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { PolicyRuleDto } from './dto/policy-rule.dto';
import { PolicyDto } from './dto/policy.dto';
import { PolicyService } from './policy.service';

@Auth()
@Roles(Role.Admin)
@ApiTags('policies')
@Controller('policies')
export class PolicyController {
  constructor(private readonly policyService: PolicyService) {}

  @Post()
  @ApiResponse({ status: 201, type: PolicyDto })
  @ApiResponse({ status: 409, description: 'Policy already exists' })
  create(@Body() dto: CreatePolicyDto): Promise<PolicyDto> {
    return this.policyService.create(dto);
  }

  @Get()
  @ApiResponse({ status: 200, type: PolicyDto, isArray: true })
  findAll(): Promise<PolicyDto[]> {
    return this.policyService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: PolicyDto })
  @ApiResponse({ status: 404, description: 'Policy not found' })
  findOne(@Param('id') id: string): Promise<PolicyDto> {
    return this.policyService.findOne(+id);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Policy deleted' })
  @ApiResponse({ status: 404, description: 'Policy not found' })
  remove(@Param('id') id: string): Promise<void> {
    return this.policyService.remove(+id);
  }

  // policy_rules

  @Post(':id/rules')
  @ApiResponse({ status: 201, type: PolicyRuleDto })
  @ApiResponse({ status: 404, description: 'Policy not found' })
  @ApiResponse({
    status: 409,
    description: 'Rule already exists on this policy',
  })
  addRule(
    @Param('id') id: string,
    @Body() dto: CreatePolicyRuleDto,
  ): Promise<PolicyRuleDto> {
    return this.policyService.addRule(+id, dto);
  }

  @Delete(':id/rules/:ruleId')
  @ApiResponse({ status: 200, description: 'Rule deleted' })
  @ApiResponse({ status: 404, description: 'Policy or rule not found' })
  removeRule(
    @Param('id') id: string,
    @Param('ruleId') ruleId: string,
  ): Promise<void> {
    return this.policyService.removeRule(+id, +ruleId);
  }
}
