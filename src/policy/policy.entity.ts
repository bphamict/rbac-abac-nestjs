import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../user/user.entity';
import { Action } from './action.enum';
import { Resource } from './resource.enum';

@Entity()
export class Policy {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE', eager: false })
  subject: User;

  @Column({ type: 'varchar' })
  action: Action;

  @Column({ type: 'varchar' })
  resource: Resource;
}
