import { User } from '@prisma/client';
import type { Request } from 'express';

export interface AuthenticatedUserContext {
  userId: string;
}

export type RequestWithUser = Request & { user: AuthenticatedUserContext };

// For routes where authentication is optional
export type RequestWithMaybeUser = Request & {
  user?: AuthenticatedUserContext;
};

type AuthUser = Omit<User, 'password'>;

export interface AuthUserResponse {
  token: string;
  user: AuthUser;
}

export type { JwtPayload } from '../jwt.strategy';
