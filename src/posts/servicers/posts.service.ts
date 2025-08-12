import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { PostsQueryParams } from '../inputs/postsQueryParams.input';
import { PostListDto } from '../dtos/postsResponse.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async findAll({
    orderBy,
    limit = 10,
    page = 1,
  }: PostsQueryParams): Promise<PostListDto> {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.blogPost.findMany({
        skip,
        take: limit,
        orderBy: this._getOrderBy(orderBy),
      }),
      this.prisma.blogPost.count(),
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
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

  _getOrderBy(
    orderBy: PostsQueryParams['orderBy'],
  ): Prisma.BlogPostOrderByWithRelationInput | undefined {
    if (!orderBy) {
      return undefined;
    }

    return { [orderBy.split('.')[0]]: orderBy.split('.')[1] };
  }
}
