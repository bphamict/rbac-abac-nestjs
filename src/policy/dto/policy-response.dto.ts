import { Action } from '../action.enum';
import { Resource } from '../resource.enum';

export class PolicyResponseDto {
  id: number;
  subjectId: number;
  action: Action;
  resource: Resource;
}
