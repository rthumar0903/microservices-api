import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface CreateUserPayload {
  email: string;
  name: string;
  password: string;
}

export interface CreateOrderPayload {
  userId: string;
  product: string;
  quantity: number;
}

@Injectable()
export class ApiGatewayService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
    @Inject('USERS_SERVICE') private readonly usersClient: ClientProxy,
    @Inject('ORDERS_SERVICE') private readonly ordersClient: ClientProxy,
  ) {}

  login(payload: LoginPayload): Observable<any> {
    return this.authClient.send('auth.login', payload);
  }

  createUser(payload: CreateUserPayload): Observable<any> {
    return this.usersClient.send('users.create', payload);
  }

  findUserById(id: string): Observable<any> {
    return this.usersClient.send('users.findOne', { id });
  }

  createOrder(payload: CreateOrderPayload): Observable<any> {
    return this.ordersClient.send('orders.create', payload);
  }

  listOrdersByUser(userId: string): Observable<any> {
    return this.ordersClient.send('orders.findByUser', { userId });
  }
}
