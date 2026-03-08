import { Action } from '../enums/action.enum';
import { Effect } from '../enums/effect.enum';
import { Resource } from '../enums/resource.enum';

export class PermissionDto {
  id: number;
  subjectId: number;
  action: Action;
  resource: Resource;
  effect: Effect;
}
