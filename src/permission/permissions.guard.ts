import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ClsService } from 'nestjs-cls';
import { AppClsStore } from '../cls.store';
import { PermissionService } from './permission.service';
import { PERMISSIONS_KEY, Permission } from './permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly permissionService: PermissionService,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requirements = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requirements || requirements.length === 0) {
      return true;
    }

    const user = this.cls.get('user');

    for (const requirement of requirements) {
      const allowed = await this.permissionService.can(
        user.sub,
        requirement.action,
        requirement.resource,
      );
      if (!allowed) {
        throw new ForbiddenException(
          `Not allowed to ${requirement.action} ${requirement.resource}`,
        );
      }
    }

    return true;
  }
}
