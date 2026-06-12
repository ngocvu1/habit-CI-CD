import { IsOptional, IsString } from 'class-validator';

export default class loginDto {
  @IsString()
  @IsOptional()
  username!: string;

  @IsOptional()
  @IsString()
  password!: string;
}
