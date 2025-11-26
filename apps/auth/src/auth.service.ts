import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { ValidateTokenDto } from './dto/validate-token.dto';

@Injectable()
export class AuthService {
  // In a real app you would verify password hashes and sign JWTs.
  // For this beginner example we keep everything in memory and very simple.

  async login(payload: LoginDto) {
    // Fake user lookup and password check
    const user = {
      id: '1',
      email: payload.email,
      name: 'Demo User',
    };

    const token = `demo-token-for-${user.id}`;

    return {
      accessToken: token,
      user,
    };
  }

  async validateToken(payload: ValidateTokenDto) {
    const isValid = payload.token.startsWith('demo-token-for-');
    return {
      valid: isValid,
    };
  }
}
