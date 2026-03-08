import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { RoleDto } from './dto/role.dto';
import { Role as RoleEnum } from './enums/role.enum';
import { RoleService } from './role.service';
import { Roles } from './roles.decorator';

@Roles(RoleEnum.Admin)
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  create(@Body() dto: CreateRoleDto): Promise<RoleDto> {
    return this.roleService.create(dto);
  }

  @Get()
  findAll(): Promise<RoleDto[]> {
    return this.roleService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<RoleDto> {
    return this.roleService.findOne(+id);
  }

  @Post(':id/permissions/:permissionId')
  addPermission(
    @Param('id') id: string,
    @Param('permissionId') permissionId: string,
  ): Promise<RoleDto> {
    return this.roleService.addPermission(+id, +permissionId);
  }

  @Delete(':id/permissions/:permissionId')
  removePermission(
    @Param('id') id: string,
    @Param('permissionId') permissionId: string,
  ): Promise<RoleDto> {
    return this.roleService.removePermission(+id, +permissionId);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.roleService.remove(+id);
  }
}
