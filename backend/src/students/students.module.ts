import { Module } from '@nestjs/common';
import { StudentsService } from './students.service.js';
import { StudentsResolver } from './students.resolver.js';
import { Student } from './entities/student.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Gender } from '../common/entities/gender.entity.js';
import { GradeLevel } from '../common/entities/gradeLevel.entity.js';
import { Prefix } from '../common/entities/prefix.entity.js';
import { ClassroomStudent } from '../classrooms/entities/classroomStudent.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Student,
      Gender,
      GradeLevel,
      Prefix,
      ClassroomStudent,
    ]),
  ],
  providers: [StudentsResolver, StudentsService],
})
export class StudentsModule {}
