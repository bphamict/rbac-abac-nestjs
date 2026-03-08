import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from './entities/permission.entity';
import { PermissionController } from './permission.controller';
import { PermissionService } from './permission.service';
import { PermissionsGuard } from './permissions.guard';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Permission])],
  providers: [PermissionService, PermissionsGuard],
  controllers: [PermissionController],
  exports: [PermissionService, PermissionsGuard],
})
export class PermissionModule {}
