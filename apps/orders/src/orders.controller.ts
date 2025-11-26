import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { OrdersService } from './orders.service';
import {
  CreateOrderDto,
  FindOrdersByUserDto,
} from './dto/create-order.dto';

@Controller()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @MessagePattern('orders.create')
  create(@Payload() payload: CreateOrderDto) {
    return this.ordersService.create(payload);
  }

  @MessagePattern('orders.findByUser')
  findByUser(@Payload() payload: FindOrdersByUserDto) {
    return this.ordersService.findByUser(payload);
  }
}
