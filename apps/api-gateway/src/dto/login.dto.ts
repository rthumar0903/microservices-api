import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    example: 'demo@example.com',
    description: 'Email address of the user.',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password123',
    minLength: 6,
    description: 'User password (plain text here for demo only).',
  })
  @IsString()
  @MinLength(6)
  password: string;
}
