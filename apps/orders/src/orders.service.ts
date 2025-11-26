import { Injectable } from '@nestjs/common';
import {
  CreateOrderDto,
  FindOrdersByUserDto,
} from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  private orders: any[] = [];
  private nextId = 1;

  async create(payload: CreateOrderDto) {
    const id = String(this.nextId++);
    const order = {
      id,
      userId: payload.userId,
      product: payload.product,
      quantity: payload.quantity,
      createdAt: new Date().toISOString(),
    };

    this.orders.push(order);
    return order;
  }

  async findByUser(payload: FindOrdersByUserDto) {
    return this.orders.filter((o) => o.userId === payload.userId);
  }
}
