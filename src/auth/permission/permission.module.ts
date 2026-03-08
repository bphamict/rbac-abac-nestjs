import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from '../role/entities/role.entity';
import { Permission } from './entities/permission.entity';
import { PermissionAbilityFactory } from './permission-ability.factory';
import { PermissionController } from './permission.controller';
import { PermissionService } from './permission.service';
import { PermissionsGuard } from './permissions.guard';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Permission, Role])],
  providers: [PermissionAbilityFactory, PermissionService, PermissionsGuard],
  controllers: [PermissionController],
  exports: [PermissionAbilityFactory, PermissionService, PermissionsGuard],
})
export class PermissionModule {}
