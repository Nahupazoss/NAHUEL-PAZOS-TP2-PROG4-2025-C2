import { IsString, IsDefined } from 'class-validator';

export class LoginUsuarioDto {
  @IsString()
  @IsDefined()
  correo: string; 

  @IsString()
  @IsDefined()
  password: string;
}
