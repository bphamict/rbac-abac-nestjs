import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ClsService } from 'nestjs-cls';
import { AppClsStore } from '../../cls.store';
import { PermissionAbilityFactory } from './permission-ability.factory';
import { PERMISSIONS_KEY, Permission } from './permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly permissionAbilityFactory: PermissionAbilityFactory,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const permissions = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!permissions || permissions.length === 0) {
      return true;
    }

    const user = this.cls.get('user');
    const ability = await this.permissionAbilityFactory.build(user.roles);

    for (const permission of permissions) {
      if (!ability.can(permission.action, permission.resource)) {
        throw new ForbiddenException(
          `Not allowed to ${permission.action} ${permission.resource}`,
        );
      }
    }

    return true;
  }
}
