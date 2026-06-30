import { IsOptional } from "class-validator";

export class QueryPostDto {
    @IsOptional()
    title?: string;
}