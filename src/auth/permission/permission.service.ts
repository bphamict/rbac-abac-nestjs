import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { PermissionDto } from './dto/permission.dto';
import { Permission } from './entities/permission.entity';
import { Action } from './enums/action.enum';
import { Resource } from './enums/resource.enum';
import { PermissionAbilityFactory } from './permission-ability.factory';

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
    private readonly permissionAbilityFactory: PermissionAbilityFactory,
  ) {}

  async create(dto: CreatePermissionDto): Promise<PermissionDto> {
    const existing = await this.permissionRepository.findOne({
      where: { action: dto.action, resource: dto.resource },
    });
    if (existing) {
      throw new ConflictException(
        `Permission '${dto.action} ${dto.resource}' already exists`,
      );
    }
    const permission = this.permissionRepository.create(dto);
    return this.permissionRepository.save(permission);
  }

  findAll(): Promise<PermissionDto[]> {
    return this.permissionRepository.find();
  }

  async remove(id: number): Promise<void> {
    const permission = await this.permissionRepository.findOne({
      where: { id },
    });
    if (!permission) {
      throw new NotFoundException(`Permission #${id} not found`);
    }
    await this.permissionRepository.delete(id);
  }

  async can(
    roleNames: string[],
    action: Action,
    resource: Resource,
  ): Promise<boolean> {
    if (roleNames.length === 0) return false;
    const ability = await this.permissionAbilityFactory.build(roleNames);
    return ability.can(action, resource);
  }
}
