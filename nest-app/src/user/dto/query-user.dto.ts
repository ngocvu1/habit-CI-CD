import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export default class queryUserDto {
  @IsOptional()
  @IsString()
  fullname?: string;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  age?: number;
}
