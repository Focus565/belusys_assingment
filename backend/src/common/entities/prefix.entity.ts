import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Teacher } from '../../classrooms/entities/teacher.entity.js';
import { Student } from '../../students/entities/student.entity.js';
import type { Relation } from 'typeorm';

@ObjectType()
@Entity('master_prefix')
export class Prefix {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ length: 150 })
  name: string;

  @Field()
  @Column({ name: 'short_name', length: 150 })
  shortName: string;

  @Field(() => Int)
  @Column({ name: 'gender_id' })
  genderId: number;

  @Field(() => Int)
  @Column({ name: 'sort_order' })
  sortOrder: number;

  @Field()
  @Column({ name: 'is_active' })
  isActive: boolean;

  @OneToMany(() => Student, (student) => student.prefix)
  @Field(() => [Student])
  students: Relation<Student[]>;

  @OneToMany(() => Teacher, (teacher) => teacher.prefix)
  @Field(() => [Teacher])
  teachers: Relation<Teacher[]>;
}
