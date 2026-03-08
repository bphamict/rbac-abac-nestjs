import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PolicyRule } from './entities/policy-rule.entity';
import { Policy } from './entities/policy.entity';
import { PoliciesGuard } from './policies.guard';
import { PolicyAbilityFactory } from './policy-ability.factory';
import { PolicyController } from './policy.controller';
import { PolicyService } from './policy.service';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Policy, PolicyRule])],
  providers: [PoliciesGuard, PolicyAbilityFactory, PolicyService],
  controllers: [PolicyController],
  exports: [PoliciesGuard, PolicyAbilityFactory, PolicyService],
})
export class PolicyModule {}
