import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { Role } from '../role/enums/role.enum';
import { Roles } from '../role/roles.decorator';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { PermissionDto } from './dto/permission.dto';
import { PermissionService } from './permission.service';

@Roles(Role.Admin)
@Controller('permissions')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Post()
  create(@Body() dto: CreatePermissionDto): Promise<PermissionDto> {
    return this.permissionService.create(dto);
  }

  @Get()
  findAll(): Promise<PermissionDto[]> {
    return this.permissionService.findAll();
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.permissionService.remove(+id);
  }
}
