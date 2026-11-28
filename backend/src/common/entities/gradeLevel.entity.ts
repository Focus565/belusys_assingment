import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Student } from '../../students/entities/student.entity.js';
import { GradeLevelStage } from '../enum/gradeLevel-stage.enum.js';
import { Classroom } from '../../classrooms/entities/classroom.entity.js';
import type { Relation } from 'typeorm';

@ObjectType()
@Entity('grade_levels')
export class GradeLevel {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ length: 10 })
  code: string;

  @Field()
  @Column({ length: 50 })
  name: string;

  @Field()
  @Column({ length: 100, name: 'full_name' })
  fullName: string;

  @Field(() => GradeLevelStage)
  @Column({
    type: 'enum',
    enum: GradeLevelStage,
  })
  stage: GradeLevelStage;

  @Field(() => Int)
  @Column({ name: 'sort_order' })
  sortOrder: number;

  @OneToMany(() => Student, (student) => student.gradeLevel)
  @Field(() => [Student])
  students: Relation<Student[]>;

  @OneToMany(() => Classroom, (classroom) => classroom.gradeLevel)
  @Field(() => [Classroom])
  classrooms: Relation<Classroom[]>;

}
