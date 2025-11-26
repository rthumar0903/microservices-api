import { Injectable } from '@nestjs/common';
import { CreateUserDto, FindUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users = new Map<string, any>();
  private nextId = 1;

  async createUser(payload: CreateUserDto) {
    const id = String(this.nextId++);
    const user = {
      id,
      email: payload.email,
      name: payload.name,
    };
    this.users.set(id, user);
    return user;
  }

  async findUser(payload: FindUserDto) {
    if (payload.id && this.users.has(payload.id)) {
      return this.users.get(payload.id);
    }
    return null;
  }
}
