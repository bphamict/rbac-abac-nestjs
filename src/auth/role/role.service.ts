import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from '../permission/entities/permission.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { RoleDto } from './dto/role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  async create(dto: CreateRoleDto): Promise<RoleDto> {
    const role = this.roleRepository.create({ name: dto.name });
    if (dto.permissions?.length) {
      role.permissions = await this.permissionRepository.findByIds(
        dto.permissions.map((p) => p.id),
      );
    }
    return this.roleRepository.save(role);
  }

  findAll(): Promise<RoleDto[]> {
    return this.roleRepository.find();
  }

  async findOne(id: number): Promise<RoleDto> {
    const role = await this.roleRepository.findOne({ where: { id } });
    if (!role) throw new NotFoundException(`Role #${id} not found`);
    return role;
  }

  async addPermission(roleId: number, permissionId: number): Promise<RoleDto> {
    const role = await this.roleRepository.findOne({
      where: { id: roleId },
    });
    if (!role) throw new NotFoundException(`Role #${roleId} not found`);

    const permission = await this.permissionRepository.findOne({
      where: { id: permissionId },
    });
    if (!permission)
      throw new NotFoundException(`Permission #${permissionId} not found`);

    role.permissions = [...(role.permissions ?? []), permission];
    return this.roleRepository.save(role);
  }

  async removePermission(
    roleId: number,
    permissionId: number,
  ): Promise<RoleDto> {
    const role = await this.roleRepository.findOne({
      where: { id: roleId },
    });
    if (!role) throw new NotFoundException(`Role #${roleId} not found`);

    role.permissions = (role.permissions ?? []).filter(
      (p) => p.id !== permissionId,
    );
    return this.roleRepository.save(role);
  }

  async remove(id: number): Promise<void> {
    const role = await this.roleRepository.findOne({ where: { id } });
    if (!role) throw new NotFoundException(`Role #${id} not found`);
    await this.roleRepository.delete(id);
  }
}
