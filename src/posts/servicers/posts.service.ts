import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { PostsQueryParams } from '../inputs/postsQueryParams.input';
import { PostListDto, PostWithCommentsDto } from '../dtos/postsResponse.dto';
import { CommentsListDto } from 'src/comments/dtos/comments.dto';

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

  getById(
    id: string,
    {
      comments,
    }: {
      comments?: {
        limit?: number;
        page?: number;
      };
    } = {},
  ): Promise<PostWithCommentsDto | null> {
    const { limit = 10, page = 1 } = comments || {};
    const skip = (page - 1) * limit;

    return this.prisma.blogPost.findUnique({
      where: { id },
      include: {
        comments: {
          skip,
          take: limit,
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

  async getCommentsByPostIdPaginated(
    id: string,
    { limit = 10, page = 1 }: { limit?: number; page?: number },
  ): Promise<CommentsListDto> {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.comment.findMany({
        where: { blogPostId: id },
        skip,
        take: limit,
        include: {
          guest: true,
          user: {
            omit: {
              password: true,
            },
          },
        },
      }),
      this.prisma.comment.count({
        where: { blogPostId: id },
      }),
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
