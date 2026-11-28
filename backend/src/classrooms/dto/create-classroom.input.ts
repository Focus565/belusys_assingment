import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber } from 'class-validator';

@InputType()
export class CreateClassroomInput {
  @Field()
  @IsNotEmpty()
  roomNo: string;

  @Field()
  @IsNotEmpty()
  roomName: string;

  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  academicYear: number;

  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  gradeLevelID: number;

  @Field(() => Int,{ nullable: true })
  @IsNumber()
  teacherId?: number;
}
