import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateClassroomInput } from './dto/create-classroom.input.js';
import { UpdateClassroomInput } from './dto/update-classroom.input.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Classroom } from './entities/classroom.entity.js';
import { Teacher } from './entities/teacher.entity.js';
import { GradeLevel } from '../common/entities/gradeLevel.entity.js';
import { FindOptionsWhere, Like, Repository } from 'typeorm';
import { ClassroomStudent } from './entities/classroomStudent.entity.js';
// import { Student } from '../students/entities/student.entity.js';

@Injectable()
export class ClassroomsService {
  constructor(
    @InjectRepository(Classroom)
    private readonly classroomRepository: Repository<Classroom>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(ClassroomStudent)
    private readonly classroomStudentRepository: Repository<ClassroomStudent>,
    @InjectRepository(GradeLevel)
    private readonly gradeLevelRepository: Repository<GradeLevel>,
    // @InjectRepository(Student)
    // private readonly studentRepository: Repository<Student>,
  ) {}

  async create(input: CreateClassroomInput) {
    const { teacherId, gradeLevelID, ...classroomData } = input;

    const gradeLevel = await this.requireRelation(
      this.gradeLevelRepository,
      gradeLevelID,
      'Grade level',
    );

    let teacher: Teacher | undefined;
    if (teacherId !== undefined) {
      teacher = await this.requireRelation(
        this.teacherRepository,
        teacherId,
        'Teacher',
      );
    }

    const classroom = this.classroomRepository.create({
      ...classroomData,
      teacher,
      gradeLevel,
    });
    return this.classroomRepository.save(classroom);
  }

  findAll(
    skip = 0,
    take = 20,
    roomNo: string | undefined = undefined,
    roomName: string | undefined = undefined,
    teacherName: string | undefined = undefined,
  ): Promise<Classroom[]> {
    const base: FindOptionsWhere<Classroom> = {};
    if (roomNo) {
      base.roomNo = Like(`%${roomNo}%`);
    }
    if (roomName) {
      base.roomName = Like(`%${roomName}%`);
    }
    const where: FindOptionsWhere<Classroom>[] = [];
    if (teacherName) {
      where.push(
        { ...base, teacher: { firstName: Like(`%${teacherName}%`) } },
        { ...base, teacher: { lastName: Like(`%${teacherName}%`) } },
      );
    } else {
      where.push(base);
    }
    return this.classroomRepository.find({
      order: { id: 'ASC' },
      where,
      relations: { gradeLevel: true, teacher: { prefix: true } },
      skip,
      take,
    });
  }

  findOne(classroomId: number) {
    return this.classroomStudentRepository.find({
      where: {
        classroom: { id: classroomId },
      },
      relations: {
        student: { prefix: true, gender: true },
      },
    });
  }

  async update(input: UpdateClassroomInput): Promise<Classroom> {
    const { id, teacherId, gradeLevelID, ...changes } = input;
    const relations: Partial<Pick<Classroom, 'teacher' | 'gradeLevel'>> = {};

    if (teacherId !== undefined) {
      relations.teacher = await this.requireRelation(
        this.teacherRepository,
        teacherId,
        'Teacher',
      );
    }
    if (gradeLevelID !== undefined) {
      relations.gradeLevel = await this.requireRelation(
        this.gradeLevelRepository,
        gradeLevelID,
        'Grade level',
      );
    }

    const classroom = await this.classroomRepository.preload({
      id,
      ...changes,
      ...relations,
    });
    if (!classroom) {
      throw new NotFoundException(`Classroom #${id} not found`);
    }
    return this.classroomRepository.save(classroom);
  }

  private async requireRelation<Entity extends object>(
    repository: Repository<Entity>,
    id: number,
    label: string,
  ): Promise<Entity> {
    const entity = await repository.findOne({ where: { id } as never });
    if (!entity) {
      throw new NotFoundException(`${label} not found`);
    }
    return entity;
  }

  async remove(id: number) {
    const result = await this.classroomRepository.softDelete(id);
    if (!result.affected) {
      throw new NotFoundException(`Classroom #${id} not found`);
    }
    return true;
  }

  async addedStudent(
    classroomId: number,
    studentId: number,
    academicYear: number,
  ) {
    const classroomStudent = this.classroomStudentRepository.create({
      classroom: { id: classroomId },
      student: { id: studentId },
      academicYear,
    });
    return this.classroomStudentRepository.save(classroomStudent);
  }

  async removeClassroomStudent(id: number) {
    const result = await this.classroomStudentRepository.softDelete(id);
    if (!result.affected) {
      throw new NotFoundException(`Classroom student not found`);
    }
    return true;
  }

  async getAllTeacher() {
    return this.teacherRepository.find({ relations: { prefix: true } });
  }
}
