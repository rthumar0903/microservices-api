import { IsInt, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  userId: string;

  @IsString()
  @MinLength(2)
  product: string;

  @IsInt()
  @IsPositive()
  quantity: number;
}

export class FindOrdersByUserDto {
  @IsString()
  userId: string;
}


