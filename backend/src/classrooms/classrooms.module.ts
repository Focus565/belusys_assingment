import { Module } from '@nestjs/common';
import { ClassroomsService } from './classrooms.service.js';
import { ClassroomsResolver } from './classrooms.resolver.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Classroom } from './entities/classroom.entity.js';
import { Teacher } from './entities/teacher.entity.js';
import { GradeLevel } from '../common/entities/gradeLevel.entity.js';
import { Prefix } from '../common/entities/prefix.entity.js';
import { ClassroomStudent } from './entities/classroomStudent.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Classroom,
      ClassroomStudent,
      Teacher,
      GradeLevel,
      Prefix,
    ]),
  ],
  providers: [ClassroomsResolver, ClassroomsService],
})
export class ClassroomsModule {}
