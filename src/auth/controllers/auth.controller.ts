import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { AuthService } from '../servicers/auth.service';
import { AuthRegisterInput } from '../inputs/auth-register.input';
import { AuthLoginInput } from '../inputs/auth-login.input';
import { ApiResponse } from '@nestjs/swagger';
import { AuthUserResponse } from '../dtos/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiResponse({
    status: 200,
    description: 'The user',
    type: AuthUserResponse,
  })
  async login(@Body() body: AuthLoginInput): Promise<AuthUserResponse> {
    return this.authService.login(body);
  }

  @Post('register')
  @ApiResponse({
    status: 200,
    description: 'The user',
    type: AuthUserResponse,
  })
  async register(@Body() body: AuthRegisterInput): Promise<AuthUserResponse> {
    return this.authService.register(body);
  }
}
