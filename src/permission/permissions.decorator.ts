import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { Action } from './enums/action.enum';
import { Resource } from './enums/resource.enum';
import { PermissionsGuard } from './permissions.guard';

export interface Permission {
  action: Action;
  resource: Resource;
}

export const PERMISSIONS_KEY = 'permissions';
export const Permissions = (...permissions: Permission[]) =>
  applyDecorators(
    SetMetadata(PERMISSIONS_KEY, permissions),
    UseGuards(PermissionsGuard),
  );
