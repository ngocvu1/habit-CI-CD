import { IsOptional, IsString } from "class-validator";

export default class createCommentDto {

    @IsOptional()
    @IsString()
    content: string;

} 