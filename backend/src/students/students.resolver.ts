import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { StudentsService } from './students.service.js';
import { Student } from './entities/student.entity.js';
import { CreateStudentInput } from './dto/create-student.input.js';
import { UpdateStudentInput } from './dto/update-student.input.js';
import { GradeLevel } from '../common/entities/gradeLevel.entity.js';
import { Prefix } from '../common/entities/prefix.entity.js';
import { Gender } from '../common/entities/gender.entity.js';

@Resolver(() => Student)
export class StudentsResolver {
  constructor(private readonly studentsService: StudentsService) {}

  @Mutation(() => Student)
  createStudent(
    @Args('createStudentInput') createStudentInput: CreateStudentInput,
  ) {
    return this.studentsService.create(createStudentInput);
  }

  @Query(() => [Student], { name: 'students' })
  findAll(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 20 }) take: number,
    @Args('studentCode', { type: () => Int, nullable: true })
    studentCode: number | undefined,
    @Args('name', { type: () => String, nullable: true })
    name: string | undefined,
    @Args('gradeLevelId', { type: () => Int, nullable: true })
    gradeLevelId: number,
  ) {
    return this.studentsService.findAll(
      skip,
      take,
      studentCode,
      name,
      gradeLevelId,
    );
  }

  @Mutation(() => Student)
  updateStudent(
    @Args('updateStudentInput') updateStudentInput: UpdateStudentInput,
  ) {
    return this.studentsService.update(updateStudentInput);
  }

  @Mutation(() => Boolean)
  removeStudent(@Args('id', { type: () => Int }) id: number) {
    return this.studentsService.remove(id);
  }

  @Query(() => [GradeLevel], { name: 'gradeLevels' })
  getAllGradeLevel() {
    return this.studentsService.getAllGradeLevel();
  }

  @Query(() => [Prefix], { name: 'prefixs' })
  getAllPrefix() {
    return this.studentsService.getAllPrefix();
  }

  @Query(() => [Gender], { name: 'genders' })
  getAllGender() {
    return this.studentsService.getAllGender();
  }
}
