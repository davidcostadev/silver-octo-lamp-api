import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import { RequestWithMaybeUser } from './models/auth.models';

@Injectable()
export class JwtOptionalAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext): Request {
    return context.switchToHttp().getRequest<RequestWithMaybeUser>();
  }

  // Do not throw on missing/invalid token; just proceed anonymously
  handleRequest(err: any, user: any) {
    if (err) {
      return null;
    }
    return user ?? null;
  }
}
