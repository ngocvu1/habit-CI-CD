import { IsNumber, IsOptional, IsString } from "class-validator";


export default class updateUserDto {
    @IsOptional()
    @IsString()
    name?: string;
    
    @IsOptional()
    @IsNumber()
    age?: number;
}