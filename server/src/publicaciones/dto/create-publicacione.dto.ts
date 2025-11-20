import { IsNotEmpty, IsString, IsOptional, IsUrl } from 'class-validator';

export class CreatePublicacionDto 
{
  @IsNotEmpty()
  @IsString()
  descripcion: string;

  @IsNotEmpty()
  @IsString()
  imageUrl: string;
}
