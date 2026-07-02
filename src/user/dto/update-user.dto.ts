import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export default class updateUserDto {
  @IsOptional()
  @IsString()
  @ApiProperty()
  fullname?: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty()
  age?: number;
}
