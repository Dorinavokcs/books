import { IsString, IsInt, IsDefined, MinLength, Min, IsBoolean, IsOptional} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBookDto {

    @IsString() @MinLength(1)
    title!: string;

    @IsString() @MinLength(1)
    author!: string;

    @Type(()=> Number)
    @IsInt()
    @Min(0)
    year!: number;

}

export class UpdateBookPatchDto {
    @IsOptional()
    @IsString() @MinLength(1)
    title?: string;

    @IsOptional()
    @IsString() @MinLength(1)
    author?: string;

    @IsOptional()
    @Type(()=> Number)
    @IsInt()
    @Min(0)
    year?: number;

    @IsOptional()
    @IsBoolean()
    available?: boolean;
}
