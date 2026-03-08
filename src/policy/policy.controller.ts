import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { Role } from '../role/enums/role.enum';
import { Roles } from '../role/roles.decorator';
import { CreatePolicyDto } from './dto/create-policy.dto';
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
  findAll(@Query('subjectId') subjectId?: string): Promise<PolicyDto[]> {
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
