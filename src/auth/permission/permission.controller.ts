import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth.decorator';
import { Role } from '../role/enums/role.enum';
import { Roles } from '../role/roles.decorator';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { PermissionDto } from './dto/permission.dto';
import { PermissionService } from './permission.service';

@Auth()
@Roles(Role.Admin)
@ApiTags('permissions')
@Controller('permissions')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Post()
  @ApiResponse({ status: 201, type: PermissionDto })
  @ApiResponse({ status: 409, description: 'Permission already exists' })
  create(@Body() dto: CreatePermissionDto): Promise<PermissionDto> {
    return this.permissionService.create(dto);
  }

  @Get()
  @ApiResponse({ status: 200, type: PermissionDto, isArray: true })
  findAll(): Promise<PermissionDto[]> {
    return this.permissionService.findAll();
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Permission deleted' })
  @ApiResponse({ status: 404, description: 'Permission not found' })
  remove(@Param('id') id: string): Promise<void> {
    return this.permissionService.remove(+id);
  }
}
