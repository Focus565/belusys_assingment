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
import { Teacher } from './teacher.entity.js';
import { GradeLevel } from '../../common/entities/gradeLevel.entity.js';
import { ClassroomStudent } from './classroomStudent.entity.js';

@ObjectType()
@Entity('classrooms')
export class Classroom {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ name: 'room_no', length: 20 })
  roomNo: string;

  @Field(() => Int)
  @Column({ name: 'academic_year' })
  academicYear: number;

  @ManyToOne(() => GradeLevel)
  @JoinColumn({ name: 'grade_level_id' })
  @Field(() => GradeLevel)
  gradeLevel: Relation<GradeLevel>;

  @ManyToOne(() => Teacher)
  @JoinColumn({ name: 'homeroom_teacher_id' })
  @Field(() => Teacher, { nullable: true })
  teacher?: Relation<Teacher>;

  @Field()
  @Column({ name: 'room_name', length: 100 })
  roomName: string;

  @OneToMany(
    () => ClassroomStudent,
    (classroomStudents) => classroomStudents.classroom,
  )
  @Field(() => ClassroomStudent)
  classroomStudents: Relation<ClassroomStudent[]>;

  @Field()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Field()
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Field()
  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;
}
