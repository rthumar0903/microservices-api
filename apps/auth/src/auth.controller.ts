import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ValidateTokenDto } from './dto/validate-token.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern('auth.login')
  login(@Payload() payload: LoginDto) {
    return this.authService.login(payload);
  }

  @MessagePattern('auth.validate')
  validate(@Payload() payload: ValidateTokenDto) {
    return this.authService.validateToken(payload);
  }
}
