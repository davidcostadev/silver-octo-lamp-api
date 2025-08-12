import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  findAll() {
    return this.prisma.blogPost.findMany({
      include: {
        comments: true,
      },
    });
  }

  getById(id: string) {
    return this.prisma.blogPost.findUnique({
      where: { id },
      include: {
        comments: {
          include: {
            guest: true,
            user: {
              omit: {
                password: true,
              },
            },
          },
        },
      },
    });
  }

  create(data: Prisma.BlogPostCreateInput) {
    return this.prisma.blogPost.create({
      data,
    });
  }
}
