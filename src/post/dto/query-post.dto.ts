import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsInt, IsOptional, IsString, Min } from "class-validator";

export class QueryPostDto {
    @IsOptional()
    @ApiProperty()
    title?: string;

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