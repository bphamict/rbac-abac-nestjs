import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { Policy } from './policy.entity';
import { PolicyService } from './policy.service';
import { PolicyController } from './policy.controller';
import { PoliciesGuard } from './policies.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Policy])],
  providers: [
    PolicyService,
    {
      provide: APP_GUARD,
      useClass: PoliciesGuard,
    },
  ],
  controllers: [PolicyController],
  exports: [PolicyService],
})
export class PolicyModule {}
