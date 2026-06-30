import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePostDto {
    @IsString()
    @IsNotEmpty()
    @IsOptional()
    title!: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    content!: string;

}
