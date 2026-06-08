import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString } from "class-validator";

export default class queryUserDto {
    @IsOptional()
    @IsString()
    name?: string;

    @IsNumber()
    @Type(() => Number) // Tự động convert string sang number
    age: number;

}