import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Teacher } from './teacher.entity.js';
import { GradeLevel } from '../../common/entities/gradeLevel.entity.js';
import { Student } from '../../students/entities/student.entity.js';
import { Classroom } from './classroom.entity.js';

@ObjectType()
@Entity('classroom_students')
export class ClassroomStudent {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Classroom)
  @JoinColumn({ name: 'classroom_id' })
  @Field(() => Classroom)
  classroom: Relation<Classroom>;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'student_id' })
  @Field(() => Student)
  student: Relation<Student>;

  @Field(() => Int)
  @Column({ name: 'academic_year' })
  academicYear: number;

  @Field()
  @CreateDateColumn({ name: 'added_at' })
  addedAt: Date;

  @Field()
  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;
}
