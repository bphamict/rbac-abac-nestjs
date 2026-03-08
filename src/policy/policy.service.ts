import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Policy } from './policy.entity';
import { Action } from './action.enum';
import { Resource } from './resource.enum';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { PolicyResponseDto } from './dto/policy-response.dto';

@Injectable()
export class PolicyService {
  constructor(
    @InjectRepository(Policy)
    private readonly policyRepository: Repository<Policy>,
  ) {}

  async create(dto: CreatePolicyDto): Promise<PolicyResponseDto> {
    const policy = this.policyRepository.create(dto);
    return this.policyRepository.save(policy);
  }

  findAll(): Promise<PolicyResponseDto[]> {
    return this.policyRepository.find();
  }

  findBySubject(subjectId: number): Promise<PolicyResponseDto[]> {
    return this.policyRepository.findBy({ subjectId });
  }

  async remove(id: number): Promise<void> {
    const policy = await this.policyRepository.findOne({ where: { id } });
    if (!policy) {
      throw new NotFoundException(`Policy #${id} not found`);
    }
    await this.policyRepository.delete(id);
  }

  async can(
    subjectId: number,
    action: Action,
    resource: Resource,
  ): Promise<boolean> {
    const count = await this.policyRepository.count({
      where: [
        { subjectId, action, resource },
        { subjectId, action: Action.Manage, resource },
      ],
    });
    return count > 0;
  }
}
