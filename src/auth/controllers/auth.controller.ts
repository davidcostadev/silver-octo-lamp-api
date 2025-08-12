import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { AuthService } from '../servicers/auth.service';
import { AuthRegisterInput } from '../inputs/auth-register.input';
import { AuthLoginInput } from '../inputs/auth-login.input';
import { AuthUserResponse } from '../models/auth.models';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: AuthLoginInput): Promise<AuthUserResponse> {
    return this.authService.login(body);
  }

  @Post('register')
  async register(@Body() body: AuthRegisterInput): Promise<AuthUserResponse> {
    return this.authService.register(body);
  }
}
