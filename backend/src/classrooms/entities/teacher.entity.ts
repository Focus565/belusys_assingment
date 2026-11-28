import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Prefix } from '../../common/entities/prefix.entity.js';
import { Classroom } from './classroom.entity.js';

@ObjectType()
@Entity('teachers')
export class Teacher {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ name: 'teacher_code', length: 20 })
  teacherCode: string;

  @ManyToOne(() => Prefix)
  @JoinColumn({ name: 'prefix_id' })
  @Field(() => Prefix)
  prefix: Relation<Prefix>;

  @Field()
  @Column({ name: 'first_name', length: 100 })
  firstName: string;

  @Field()
  @Column({ name: 'last_name', length: 100 })
  lastName: string;

  @Field()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Field()
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Field()
  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @Field(() => [Classroom])
  @OneToMany(() => Classroom, (classroom) => classroom.teacher)
  classrooms: Relation<Classroom[]>;
}
