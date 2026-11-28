import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber } from 'class-validator';
@InputType()
export class CreateStudentInput {
  @Field()
  @IsNotEmpty()
  studentCode: string;

  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  prefixID: number;

  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  genderId: number;

  @Field()
  @IsNotEmpty()
  firstName: string;

  @Field()
  @IsNotEmpty()
  lastName: string;

  @Field()
  @IsNotEmpty()
  birthDate: Date;

  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  gradeLevelID: number;
}
