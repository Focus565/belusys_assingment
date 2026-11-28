import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentInput } from './dto/create-student.input.js';
import { UpdateStudentInput } from './dto/update-student.input.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity.js';
import { FindOptionsWhere, Like, Repository } from 'typeorm';
import { Gender } from '../common/entities/gender.entity.js';
import { GradeLevel } from '../common/entities/gradeLevel.entity.js';
import { Prefix } from '../common/entities/prefix.entity.js';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(Gender)
    private readonly genderRepository: Repository<Gender>,
    @InjectRepository(GradeLevel)
    private readonly gradeLevelRepository: Repository<GradeLevel>,
    @InjectRepository(Prefix)
    private readonly prefixRepository: Repository<Prefix>,
  ) {}

  async create(createStudentInput: CreateStudentInput) {
    const { genderId, gradeLevelID, prefixID, ...studentData } =
      createStudentInput;

    const gender = await this.requireRelation(
      this.genderRepository,
      genderId,
      'Gender',
    );
    const gradeLevel = await this.requireRelation(
      this.gradeLevelRepository,
      gradeLevelID,
      'Grade level',
    );
    const prefix = await this.requireRelation(
      this.prefixRepository,
      prefixID,
      'Prefix',
    );

    const student = this.studentRepository.create({
      ...studentData,
      gender,
      gradeLevel,
      prefix,
    });
    return this.studentRepository.save(student);
  }

  findAll(
    skip = 0,
    take = 20,
    studentCode: number | undefined = undefined,
    name: string | undefined = undefined,
    gradeLevelId: number | undefined = undefined,
  ): Promise<Student[]> {
    const base: FindOptionsWhere<Student> = {};
    if (studentCode) {
      base.studentCode = Like(`%${studentCode}%`);
    }
    if (gradeLevelId) {
      base.gradeLevel = { id: gradeLevelId };
    }
    const where: FindOptionsWhere<Student>[] = [];
    if (name) {
      where.push(
        { ...base, firstName: Like(`%${name}%`) },
        { ...base, lastName: Like(`%${name}%`) },
      );
    } else {
      where.push(base);
    }

    return this.studentRepository.find({
      where,
      order: { id: 'ASC' },
      relations: { gender: true, gradeLevel: true, prefix: true },
      skip,
      take,
    });
  }

  async update(input: UpdateStudentInput): Promise<Student> {
    const { id, genderId, gradeLevelID, prefixID, ...changes } = input;

    const relations: Partial<Pick<Student, 'gender' | 'gradeLevel' | 'prefix'>> =
      {};

    if (genderId !== undefined) {
      relations.gender = await this.requireRelation(
        this.genderRepository,
        genderId,
        'Gender',
      );
    }
    if (gradeLevelID !== undefined) {
      relations.gradeLevel = await this.requireRelation(
        this.gradeLevelRepository,
        gradeLevelID,
        'Grade level',
      );
    }
    if (prefixID !== undefined) {
      relations.prefix = await this.requireRelation(
        this.prefixRepository,
        prefixID,
        'Prefix',
      );
    }

    const student = await this.studentRepository.preload({
      id,
      ...changes,
      ...relations,
    });
    if (!student) {
      throw new NotFoundException(`Student #${id} not found`);
    }
    return this.studentRepository.save(student);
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
    const result = await this.studentRepository.softDelete(id);
    if (!result.affected) {
      throw new NotFoundException(`Student #${id} not found`);
    }
    return true;
  }

  async getAllGradeLevel() {
    return this.gradeLevelRepository.find({ order: { sortOrder: 'ASC' } });
  }

  async getAllPrefix() {
    return this.prefixRepository.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC' },
    });
  }

  async getAllGender() {
    return this.genderRepository.find();
  }
}
