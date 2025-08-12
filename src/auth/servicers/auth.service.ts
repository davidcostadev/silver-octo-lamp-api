import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthLoginInput } from '../inputs/auth-login.input';
import { AuthRegisterInput } from '../inputs/auth-register.input';
import * as bcrypt from 'bcryptjs';
import { AuthUserResponse } from '../models/auth.models';
import { omit } from 'lodash';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(data: AuthLoginInput): Promise<AuthUserResponse> {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const validPassword = await bcrypt.compare(data.password, user.password);

    if (!validPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwtService.sign({ userId: user.id });
    const safeUser = omit(user, ['password']);

    return {
      token,
      user: safeUser,
    };
  }

  async register(data: AuthRegisterInput): Promise<AuthUserResponse> {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new UnauthorizedException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });

    const token = this.jwtService.sign({ userId: user.id });
    const safeUser = omit(user, ['password']);

    return {
      token,
      user: safeUser,
    };
  }
}
