import { IsDefined, IsString, isString } from "class-validator";

export class CreateUsuarioDto 
{
    @IsString()
    @IsDefined()
    nombre: string;

    @IsString()
    @IsDefined()
    apellido: string;

    @IsString()
    @IsDefined()
    correo: string;

    @IsString()
    @IsDefined()
    username: string;

    @IsString()
    @IsDefined()
    password: string;
     
    @IsDefined()
    fechanacimiento: Date;

    @IsString()
    @IsDefined()
    descripcion : string;

    @IsString()
    @IsDefined()
    fotoUrl : string;
}
