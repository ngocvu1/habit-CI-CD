import { IsNumber, IsString } from 'class-validator';

export default class createUserDto {
  @IsString()
  name!: string;

  @IsNumber()
  age!: number;
}
