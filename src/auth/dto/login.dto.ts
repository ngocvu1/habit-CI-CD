import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export default class loginDto {
  @IsString()
  @IsOptional()
  @ApiProperty({ example: 'ngocvu3723' })
  username!: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'ngocvu123' })
  password!: string;
}
