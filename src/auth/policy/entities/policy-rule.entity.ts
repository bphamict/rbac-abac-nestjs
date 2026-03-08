import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Operator } from '../enums/operator.enum';
import { Policy } from './policy.entity';

@Entity()
export class PolicyRule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  policyId: number;

  @ManyToOne(() => Policy, (policy) => policy.rules, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'policyId' })
  policy: Policy;

  @Column({ type: 'varchar' })
  attribute: string;

  @Column({ type: 'varchar' })
  operator: Operator;

  @Column({ type: 'varchar' })
  value: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
