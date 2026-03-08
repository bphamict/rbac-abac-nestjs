import { Action } from '../action.enum';
import { Resource } from '../resource.enum';

export class CreatePolicyDto {
  subjectId: number;
  action: Action;
  resource: Resource;
}
