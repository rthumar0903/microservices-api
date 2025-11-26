import { IsString, MinLength } from 'class-validator';

export class ValidateTokenDto {
  @IsString()
  @MinLength(10)
  token: string;
}


