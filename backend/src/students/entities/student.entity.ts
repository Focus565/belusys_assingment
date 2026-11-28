import { Field, ID, ObjectType } from '@nestjs/graphql';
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
import { Gender } from '../../common/entities/gender.entity.js';
import { GradeLevel } from '../../common/entities/gradeLevel.entity.js';
import { Prefix } from '../../common/entities/prefix.entity.js';
import { ClassroomStudent } from '../../classrooms/entities/classroomStudent.entity.js';

@ObjectType()
@Entity('students')
export class Student {
  @Field()
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ name: 'student_code' })
  studentCode: string;

  @ManyToOne(() => Prefix)
  @JoinColumn({ name: 'prefix_id' })
  @Field(() => Prefix)
  prefix: Relation<Prefix>;

  @ManyToOne(() => Gender)
  @JoinColumn({ name: 'gender_id' })
  @Field(() => Gender)
  gender: Relation<Gender>;

  @Field()
  @Column({ name: 'first_name', length: 100 })
  firstName: string;

  @Field()
  @Column({ name: 'last_name', length: 100 })
  lastName: string;

  @Field()
  @Column({ name: 'birth_date' })
  birthDate: Date;

  @ManyToOne(() => GradeLevel)
  @JoinColumn({ name: 'grade_level_id' })
  @Field(() => GradeLevel)
  gradeLevel: Relation<GradeLevel>;

  @OneToMany(
    () => ClassroomStudent,
    (classroomStudents) => classroomStudents.student,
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
