import { IsString, IsNotEmpty, MinLength, MaxLength, Matches } from 'class-validator';

export class CreateArticuloDto {

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(50)
    nombre: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(5)
    @MaxLength(255)
    descripcion: string;

    @IsString()
    @MaxLength(50)
    @Matches(/^[a-zA-Z0-9 áéíóúÁÉÍÓÚ_-]*$/, {
        message: 'La búsqueda contiene caracteres no permitidos',
    })
    busqueda?: string;
}
