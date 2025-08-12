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

  create(data: Prisma.BlogPostCreateInput) {
    return this.prisma.blogPost.create({
      data,
    });
  }
}
