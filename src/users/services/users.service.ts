import { Injectable } from '@nestjs/common';
import { omit } from 'lodash';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getUser(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    return omit(user, ['password']);
  }
}
