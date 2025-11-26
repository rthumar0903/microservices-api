import { IsInt, IsPositive, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({
    example: '1',
    description: 'ID of the user placing the order.',
  })
  @IsString()
  userId: string;

  @ApiProperty({
    example: 'Book',
    description: 'Name of the product to order.',
    minLength: 2,
  })
  @IsString()
  @MinLength(2)
  product: string;

  @ApiProperty({
    example: 2,
    description: 'Number of items to order.',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  quantity: number;
}
