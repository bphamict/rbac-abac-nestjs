import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Action } from '../enums/action.enum';
import { Effect } from '../enums/effect.enum';
import { Resource } from '../enums/resource.enum';

@Entity()
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subjectId: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE', eager: false })
  @JoinColumn({ name: 'subjectId' })
  subject: User;

  @Column({ type: 'varchar' })
  action: Action;

  @Column({ type: 'varchar' })
  resource: Resource;

  @Column({ type: 'varchar', default: Effect.Allow })
  effect: Effect;
}
