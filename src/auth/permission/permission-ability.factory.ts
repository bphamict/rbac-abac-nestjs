import {
  AbilityBuilder,
  createMongoAbility,
  MongoAbility,
} from '@casl/ability';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Role } from '../role/entities/role.entity';
import { Action } from './enums/action.enum';
import { Resource } from './enums/resource.enum';

export type AppAbility = MongoAbility<[Action, Resource]>;

@Injectable()
export class PermissionAbilityFactory {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async build(roleNames: string[]): Promise<AppAbility> {
    const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility);

    if (roleNames.length > 0) {
      const roles = await this.roleRepository.find({
        where: { name: In(roleNames) },
        relations: { permissions: true },
      });

      for (const role of roles) {
        for (const permission of role.permissions) {
          can(permission.action, permission.resource);
        }
      }
    }

    return build();
  }
}
