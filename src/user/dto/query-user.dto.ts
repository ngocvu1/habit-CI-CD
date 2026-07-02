import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export default class queryUserDto {
  @ApiPropertyOptional({
    example: 'vu',
    description: 'Search by  username or fullName',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  @ApiPropertyOptional({
    example: 'age',
    description: 'filter by  > age',
  })
  age?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({
    example: 2,
    description: 'filter page',
  })
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()  
  @Min(1)
  @ApiPropertyOptional({
    example: 1,
    description: 'filter limit',
  })
  limit?: number;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    example: 'createdAt',
    enum: ['createdAt', 'fullname'],
  })
  sortBy?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: 'DESC', enum: ['ASC', 'DESC'] })
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}
