import { PermissionDto } from '../../permission/dto/permission.dto';

export class RoleDto {
  id: number;
  name: string;
  description: string | null;
  permissions: PermissionDto[];
  createdAt: Date;
  updatedAt: Date;
}
