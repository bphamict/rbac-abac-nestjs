import { ApiProperty } from '@nestjs/swagger';
import { Action } from '../enums/action.enum';
import { Resource } from '../enums/resource.enum';

export class PermissionDto {
  @ApiProperty()
  id: number;

  @ApiProperty({ enum: Action })
  action: Action;

  @ApiProperty({ enum: Resource })
  resource: Resource;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
