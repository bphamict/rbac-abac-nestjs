import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Policy } from './entities/policy.entity';
import { PoliciesGuard } from './policies.guard';
import { PolicyController } from './policy.controller';
import { PolicyService } from './policy.service';
@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Policy])],
  providers: [PolicyService, PoliciesGuard],
  controllers: [PolicyController],
  exports: [PolicyService, PoliciesGuard],
})
export class PolicyModule {}
