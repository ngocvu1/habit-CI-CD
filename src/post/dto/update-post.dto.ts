import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Status } from '../types/status.enum';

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

    @IsEnum(Status)
    @IsNotEmpty()
    @IsOptional()
    @ApiProperty({ enum: Status })
    status?: Status;
}
