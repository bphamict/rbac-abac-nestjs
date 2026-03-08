import { ApiProperty } from '@nestjs/swagger';
import { RoleDto } from '../../auth/role/dto/role.dto';

export class UserDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty()
  username: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ type: () => RoleDto, isArray: true })
  roles: RoleDto[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
