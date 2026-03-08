import { Action } from '../enums/action.enum';
import { Resource } from '../enums/resource.enum';

export class PermissionDto {
  id: number;
  action: Action;
  resource: Resource;
  createdAt: Date;
  updatedAt: Date;
}
