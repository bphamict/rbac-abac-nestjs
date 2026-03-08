import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from '../permission/entities/permission.entity';
import { Role } from './entities/role.entity';
import { RoleController } from './role.controller';
import { RoleService } from './role.service';
import { RolesGuard } from './roles.guard';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Role, Permission])],
  providers: [RoleService, RolesGuard],
  controllers: [RoleController],
  exports: [RoleService, RolesGuard],
})
export class RoleModule {}
