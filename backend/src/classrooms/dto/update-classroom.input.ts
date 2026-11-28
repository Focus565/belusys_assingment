import { IsInt } from 'class-validator';
import { CreateClassroomInput } from './create-classroom.input.js';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateClassroomInput extends PartialType(CreateClassroomInput) {
  @Field(() => Int)
  @IsInt()
  id: number;
}
