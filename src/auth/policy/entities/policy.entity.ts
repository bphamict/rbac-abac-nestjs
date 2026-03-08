import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Effect } from '../enums/effect.enum';
import { PolicyRule } from './policy-rule.entity';

@Entity()
export class Policy {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', unique: true })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'varchar', default: Effect.Allow })
  effect: Effect;

  @OneToMany(() => PolicyRule, (rule) => rule.policy, {
    eager: true,
    cascade: true,
  })
  rules: PolicyRule[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
