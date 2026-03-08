import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { PermissionDto } from './dto/permission.dto';
import { Permission } from './entities/permission.entity';
import { Action } from './enums/action.enum';
import { Effect } from './enums/effect.enum';
import { Resource } from './enums/resource.enum';

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  async create(dto: CreatePermissionDto): Promise<PermissionDto> {
    const permission = this.permissionRepository.create(dto);
    return this.permissionRepository.save(permission);
  }

  findAll(): Promise<PermissionDto[]> {
    return this.permissionRepository.find();
  }

  findBySubject(subjectId: number): Promise<PermissionDto[]> {
    return this.permissionRepository.findBy({ subjectId });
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
    subjectId: number,
    action: Action,
    resource: Resource,
  ): Promise<boolean> {
    const denied = await this.permissionRepository.count({
      where: [
        { subjectId, action, resource, effect: Effect.Deny },
        { subjectId, action: Action.Manage, resource, effect: Effect.Deny },
      ],
    });
    if (denied > 0) return false;

    const allowed = await this.permissionRepository.count({
      where: [
        { subjectId, action, resource, effect: Effect.Allow },
        { subjectId, action: Action.Manage, resource, effect: Effect.Allow },
      ],
    });
    return allowed > 0;
  }
}
