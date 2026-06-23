import { IsOptional, IsString } from "class-validator";

export class QueryPostDto {
    @IsString()
    @IsOptional()
    title?: string;
}