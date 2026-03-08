import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePolicyRuleDto } from './dto/create-policy-rule.dto';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { PolicyRuleDto } from './dto/policy-rule.dto';
import { PolicyDto } from './dto/policy.dto';
import { PolicyRule } from './entities/policy-rule.entity';
import { Policy } from './entities/policy.entity';

@Injectable()
export class PolicyService {
  constructor(
    @InjectRepository(Policy)
    private readonly policyRepository: Repository<Policy>,
    @InjectRepository(PolicyRule)
    private readonly ruleRepository: Repository<PolicyRule>,
  ) {}

  async create(dto: CreatePolicyDto): Promise<PolicyDto> {
    const existing = await this.policyRepository.findOne({
      where: { name: dto.name },
    });
    if (existing) {
      throw new ConflictException(`Policy '${dto.name}' already exists`);
    }
    const policy = this.policyRepository.create(dto);
    return this.policyRepository.save(policy);
  }

  findAll(): Promise<PolicyDto[]> {
    return this.policyRepository.find();
  }

  findByNames(names: string[]): Promise<Policy[]> {
    return this.policyRepository.findBy(names.map((name) => ({ name })));
  }

  async findOne(id: number): Promise<PolicyDto> {
    const policy = await this.policyRepository.findOne({ where: { id } });
    if (!policy) throw new NotFoundException(`Policy #${id} not found`);
    return policy;
  }

  async remove(id: number): Promise<void> {
    const policy = await this.policyRepository.findOne({ where: { id } });
    if (!policy) throw new NotFoundException(`Policy #${id} not found`);
    await this.policyRepository.delete(id);
  }

  // policy_rules

  async addRule(
    policyId: number,
    dto: CreatePolicyRuleDto,
  ): Promise<PolicyRuleDto> {
    const policy = await this.policyRepository.findOne({
      where: { id: policyId },
    });
    if (!policy) throw new NotFoundException(`Policy #${policyId} not found`);

    const existing = await this.ruleRepository.findOne({
      where: { policyId, action: dto.action, subject: dto.subject },
    });
    if (
      existing &&
      JSON.stringify(existing.conditions) === JSON.stringify(dto.conditions)
    ) {
      throw new ConflictException(
        `Rule with same action, subject, and conditions already exists on Policy #${policyId}`,
      );
    }

    const rule = this.ruleRepository.create({ ...dto, policyId });
    return this.ruleRepository.save(rule);
  }

  async removeRule(policyId: number, ruleId: number): Promise<void> {
    const rule = await this.ruleRepository.findOne({
      where: { id: ruleId, policyId },
    });
    if (!rule)
      throw new NotFoundException(
        `Rule #${ruleId} not found on Policy #${policyId}`,
      );
    await this.ruleRepository.delete(ruleId);
  }
}
