import { IsNumber, IsOptional, IsString } from 'class-validator';

export default class updateUserDto {
  @IsOptional()
  @IsString()
  fullname?: string;

  @IsOptional()
  @IsNumber()
  age?: number;
}
