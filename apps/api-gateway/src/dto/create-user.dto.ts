import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'demo@example.com',
    description: 'Unique email of the new user.',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'Demo User',
    description: 'Display name of the user.',
    minLength: 2,
  })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({
    example: 'password123',
    description: 'Password for the new user.',
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  password: string;
}
