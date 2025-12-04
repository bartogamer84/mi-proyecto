import { IsString, IsBoolean, IsNotEmpty } from 'class-validator';

export class CreateCategoryDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    //@IsBoolean()
    //isActive: boolean;
}