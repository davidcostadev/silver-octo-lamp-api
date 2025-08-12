import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GuestCreateInput } from '../inputs/guestCreate.input';

@Injectable()
export class GuestsService {
  constructor(private readonly prisma: PrismaService) {}

  async findGuestByEmail(email: string) {
    return await this.prisma.guest.findUnique({
      where: {
        email,
      },
    });
  }

  async create(data: GuestCreateInput) {
    return await this.prisma.guest.create({
      data,
    });
  }
}
