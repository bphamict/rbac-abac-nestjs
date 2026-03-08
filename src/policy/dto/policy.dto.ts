import { Action } from '../enums/action.enum';
import { Resource } from '../enums/resource.enum';

export class PolicyDto {
  id: number;
  subjectId: number;
  action: Action;
  resource: Resource;
}
