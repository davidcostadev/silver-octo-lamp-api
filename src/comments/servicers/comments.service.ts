import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  findAll(blogPostId: string) {
    return this.prisma.comment.findMany({
      where: {
        blogPostId,
      },
    });
  }

  byPostId(blogPostId: string) {
    return this.prisma.comment.findMany({
      where: {
        blogPostId,
      },
    });
  }
}
