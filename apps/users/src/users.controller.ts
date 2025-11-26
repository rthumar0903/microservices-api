import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { CreateUserDto, FindUserDto } from './dto/create-user.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern('users.create')
  create(@Payload() payload: CreateUserDto) {
    return this.usersService.createUser(payload);
  }

  @MessagePattern('users.findOne')
  findOne(@Payload() payload: FindUserDto) {
    return this.usersService.findUser(payload);
  }
}
