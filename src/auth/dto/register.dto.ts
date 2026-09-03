import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export default class registerDto {
  @IsString()
  @IsOptional()
  @ApiProperty()
  fullname!: string;

  @IsNumber()
  @IsOptional()
  @ApiProperty()
  age!: number;

  @IsString()
  @IsOptional()
  @ApiProperty()
  username!: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  password!: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  email!: string;
}
