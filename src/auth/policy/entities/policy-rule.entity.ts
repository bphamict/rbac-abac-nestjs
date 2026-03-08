import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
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
  action: string;

  @Column({ type: 'varchar' })
  subject: string;

  @Column({ type: 'jsonb' })
  conditions: Record<string, unknown>;

  @Column({ type: 'jsonb', nullable: true })
  fields: string[] | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
