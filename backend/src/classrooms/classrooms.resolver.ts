import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { ClassroomsService } from './classrooms.service.js';
import { Classroom } from './entities/classroom.entity.js';
import { CreateClassroomInput } from './dto/create-classroom.input.js';
import { UpdateClassroomInput } from './dto/update-classroom.input.js';
import { ClassroomStudent } from './entities/classroomStudent.entity.js';
import { Teacher } from './entities/teacher.entity.js';

@Resolver(() => Classroom)
export class ClassroomsResolver {
  constructor(private readonly classroomsService: ClassroomsService) {}

  @Mutation(() => Classroom)
  createClassroom(
    @Args('createClassroomInput') createClassroomInput: CreateClassroomInput,
  ) {
    return this.classroomsService.create(createClassroomInput);
  }

  @Query(() => [Classroom], { name: 'classrooms' })
  findAll(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 20 }) take: number,
    @Args('roomNo', { type: () => String, nullable: true })
    roomNo: string | undefined,
    @Args('roomName', { type: () => String, nullable: true })
    roomName: string | undefined,
    @Args('teacherName', { type: () => String, nullable: true })
    teacherName: string | undefined,
  ) {
    return this.classroomsService.findAll(
      skip,
      take,
      roomNo,
      roomName,
      teacherName,
    );
  }

  @Query(() => [ClassroomStudent], { name: 'classroom' })
  findOne(@Args('classroomId', { type: () => Int }) classroomId: number) {
    return this.classroomsService.findOne(classroomId);
  }

  @Query(() => [Teacher], { name: 'teachers' })
  getAllTeacher() {
    return this.classroomsService.getAllTeacher();
  }

  @Mutation(() => Classroom)
  updateClassroom(
    @Args('updateClassroomInput') updateClassroomInput: UpdateClassroomInput,
  ) {
    return this.classroomsService.update(updateClassroomInput);
  }

  @Mutation(() => Boolean)
  removeClassroom(@Args('id', { type: () => Int }) id: number) {
    return this.classroomsService.remove(id);
  }

  @Mutation(() => ClassroomStudent)
  addedStudent(
    @Args('classroomId', { type: () => Int }) classroomId: number,
    @Args('studentId', { type: () => Int }) studentId: number,
    @Args('academicYear', { type: () => Int })
    academicYear: number,
  ) {
    return this.classroomsService.addedStudent(
      classroomId,
      studentId,
      academicYear,
    );
  }

  @Mutation(() => Boolean)
  removeClassRoomStudent(@Args('id', { type: () => Int }) id: number) {
    return this.classroomsService.removeClassroomStudent(id);
  }
}
