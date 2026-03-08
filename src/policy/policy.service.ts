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

  private toResponse(policy: Policy): PolicyResponseDto {
    return {
      id: policy.id,
      subjectId: policy.subject.id,
      action: policy.action,
      resource: policy.resource,
    };
  }

  async create(dto: CreatePolicyDto): Promise<PolicyResponseDto> {
    const policy = this.policyRepository.create({
      subject: { id: dto.subjectId },
      action: dto.action,
      resource: dto.resource,
    });
    const saved = await this.policyRepository.save(policy);
    const withRelation = await this.policyRepository.findOne({
      where: { id: saved.id },
      relations: ['subject'],
    });
    return this.toResponse(withRelation!);
  }

  async findAll(): Promise<PolicyResponseDto[]> {
    const policies = await this.policyRepository.find({
      relations: ['subject'],
    });
    return policies.map((p) => this.toResponse(p));
  }

  async findBySubject(subjectId: number): Promise<PolicyResponseDto[]> {
    const policies = await this.policyRepository.find({
      where: { subject: { id: subjectId } },
      relations: ['subject'],
    });
    return policies.map((p) => this.toResponse(p));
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
        { subject: { id: subjectId }, action, resource },
        { subject: { id: subjectId }, action: Action.Manage, resource },
      ],
    });
    return count > 0;
  }
}
