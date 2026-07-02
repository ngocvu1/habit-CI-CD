import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Status } from '../types/status.enum';

export class CreatePostDto {
    @IsString()
    @IsNotEmpty()
    @IsOptional()
    @ApiProperty()
    title!: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    @ApiProperty()
    content?: string | null;

    @IsEnum(Status)
    @IsNotEmpty()
    @IsOptional()
    @ApiProperty({ enum: Status })
    status!: Status;

}
