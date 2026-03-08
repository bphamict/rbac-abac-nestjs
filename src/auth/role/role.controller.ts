import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth.decorator';
import { CreateRoleDto } from './dto/create-role.dto';
import { RoleDto } from './dto/role.dto';
import { Role } from './enums/role.enum';
import { RoleService } from './role.service';
import { Roles } from './roles.decorator';

@Auth()
@Roles(Role.Admin)
@ApiTags('roles')
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  @ApiResponse({ status: 201, type: RoleDto })
  create(@Body() dto: CreateRoleDto): Promise<RoleDto> {
    return this.roleService.create(dto);
  }

  @Get()
  @ApiResponse({ status: 200, type: RoleDto, isArray: true })
  findAll(): Promise<RoleDto[]> {
    return this.roleService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: RoleDto })
  @ApiResponse({ status: 404, description: 'Role not found' })
  findOne(@Param('id') id: string): Promise<RoleDto> {
    return this.roleService.findOne(+id);
  }

  @Post(':id/permissions/:permissionId')
  @ApiResponse({ status: 201, type: RoleDto })
  @ApiResponse({ status: 404, description: 'Role or permission not found' })
  addPermission(
    @Param('id') id: string,
    @Param('permissionId') permissionId: string,
  ): Promise<RoleDto> {
    return this.roleService.addPermission(+id, +permissionId);
  }

  @Delete(':id/permissions/:permissionId')
  @ApiResponse({ status: 200, type: RoleDto })
  @ApiResponse({ status: 404, description: 'Role or permission not found' })
  removePermission(
    @Param('id') id: string,
    @Param('permissionId') permissionId: string,
  ): Promise<RoleDto> {
    return this.roleService.removePermission(+id, +permissionId);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Role deleted' })
  @ApiResponse({ status: 404, description: 'Role not found' })
  remove(@Param('id') id: string): Promise<void> {
    return this.roleService.remove(+id);
  }
}
