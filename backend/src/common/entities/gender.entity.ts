import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Student } from '../../students/entities/student.entity.js';
import type { Relation } from 'typeorm';   


@ObjectType()
@Entity('master_gender')
export class Gender {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ length: 1 })
  code: string;

  @Field()
  @Column({ length: 20 })
  name: string;

  @Field()
  @Column({ length: 20, name: 'name_en' })
  nameEn: string;

  @Field(() => Int)
  @Column({ name: 'sort_order' })
  sortOrder: number;

  @Field()
  @Column({ name: 'is_active' })
  isActive: boolean;

  @OneToMany(() => Student, (student) => student.gender)
  @Field(() => [Student])
  students: Relation<Student[]>;
}
