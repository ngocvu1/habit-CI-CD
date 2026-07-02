import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export default class createCommentDto {

    @IsOptional()
    @IsString()
    @ApiProperty()
    content: string;

} 