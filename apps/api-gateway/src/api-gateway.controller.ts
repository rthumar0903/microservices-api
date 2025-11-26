import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Observable } from 'rxjs';
import {
  ApiGatewayService,
} from './api-gateway.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateOrderDto } from './dto/create-order.dto';

@ApiTags('Gateway')
@Controller()
export class ApiGatewayController {
  constructor(private readonly apiGatewayService: ApiGatewayService) {}

  @Post('auth/login')
  @ApiOperation({ summary: 'Login user and get a demo access token' })
  @ApiBody({
    type: LoginDto,
    description: 'User credentials',
  })
  @ApiOkResponse({
    description: 'Login successful, returns a fake access token and user.',
    schema: {
      example: {
        accessToken: 'demo-token-for-1',
        user: {
          id: '1',
          email: 'demo@example.com',
          name: 'Demo User',
        },
      },
    },
  })
  login(@Body() body: LoginDto): Observable<any> {
    return this.apiGatewayService.login(body);
  }

  @Post('users')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({
    type: CreateUserDto,
    description: 'User registration payload',
  })
  @ApiOkResponse({
    description: 'User created successfully.',
    schema: {
      example: {
        id: '1',
        email: 'demo@example.com',
        name: 'Demo User',
      },
    },
  })
  createUser(@Body() body: CreateUserDto): Observable<any> {
    return this.apiGatewayService.createUser(body);
  }

  @Get('users/:id')
  @ApiOperation({ summary: 'Get a single user by ID' })
  @ApiOkResponse({
    description: 'User found.',
    schema: {
      example: {
        id: '1',
        email: 'demo@example.com',
        name: 'Demo User',
      },
    },
  })
  getUser(@Param('id') id: string): Observable<any> {
    return this.apiGatewayService.findUserById(id);
  }

  @Post('orders')
  @ApiOperation({ summary: 'Create an order for a user' })
  @ApiBody({
    type: CreateOrderDto,
    description: 'Order creation payload',
  })
  @ApiOkResponse({
    description: 'Order created.',
    schema: {
      example: {
        id: '1',
        userId: '1',
        product: 'Book',
        quantity: 2,
        createdAt: '2025-01-01T12:00:00.000Z',
      },
    },
  })
  createOrder(@Body() body: CreateOrderDto): Observable<any> {
    return this.apiGatewayService.createOrder(body);
  }

  @Get('users/:userId/orders')
  @ApiOperation({ summary: 'List all orders for a given user' })
  @ApiOkResponse({
    description: 'Array of orders for the user.',
    schema: {
      example: [
        {
          id: '1',
          userId: '1',
          product: 'Book',
          quantity: 2,
          createdAt: '2025-01-01T12:00:00.000Z',
        },
      ],
    },
  })
  listOrders(@Param('userId') userId: string): Observable<any> {
    return this.apiGatewayService.listOrdersByUser(userId);
  }
}
