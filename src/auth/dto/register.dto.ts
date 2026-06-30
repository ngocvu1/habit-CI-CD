import { IsNumber, IsOptional, IsString } from 'class-validator';

export default class registerDto {
  @IsString()
  @IsOptional()
  fullname!: string;

  @IsNumber()
  @IsOptional()
  age!: number;

  @IsString()
  @IsOptional()
  username!: string;

  @IsString()
  @IsOptional()
  password!: string;
}
