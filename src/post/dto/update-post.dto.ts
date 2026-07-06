import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdatePostDto {
    @IsString()
    @IsNotEmpty()
    @IsOptional()
    @ApiProperty()
    title?: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    @ApiProperty()
    content?: string;

    @IsBoolean()
    @IsOptional()
    @Transform(({ value }) => value === 'true')
    @ApiProperty({ default: true })
    isDraft?: boolean | null;
}
