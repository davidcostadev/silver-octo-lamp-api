import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
  BadRequestException,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { PostsService } from '../servicers/posts.service';
import { CommentsService } from 'src/comments/servicers/comments.service';
import { PostCreateInput } from '../inputs/postCreate.input';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import {
  RequestWithMaybeUser,
  RequestWithUser,
} from 'src/auth/models/auth.models';
import { CommentCreateBothInput } from 'src/comments/inputs/commentCreate.input';
import { JwtOptionalAuthGuard } from 'src/auth/jwt-optional.guard';
import { hasGuestInfo } from 'src/guests/utils/hasGuestInfo';
import { PostsQueryParams } from '../inputs/postsQueryParams.input';
import {
  PostDto,
  PostListDto,
  PostWithCommentsDto,
} from '../dtos/postsResponse.dto';
import { ApiExtraModels, ApiResponse } from '@nestjs/swagger';
import { CommentDto, CommentsListDto } from 'src/comments/dtos/comments.dto';
import { CommentsQueryParams } from 'src/comments/inputs/commentsQueryParams.input';

@ApiExtraModels(PostsQueryParams, PostListDto)
@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly commentsService: CommentsService,
  ) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'The posts',
    type: PostListDto,
  })
  async findAll(@Query() query: PostsQueryParams): Promise<PostListDto> {
    return await this.postsService.findAll(query);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'The post',
    type: PostWithCommentsDto,
  })
  async getById(@Param('id') id: string): Promise<PostWithCommentsDto> {
    const post = await this.postsService.getById(id);

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }

  @Get(':id/comments')
  @ApiResponse({
    status: 200,
    description: 'The comments',
    type: CommentsListDto,
  })
  async getCommentsByPostId(
    @Param('id') id: string,
    @Query() query: CommentsQueryParams,
  ): Promise<CommentsListDto> {
    return await this.postsService.getCommentsByPostIdPaginated(id, query);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiResponse({
    status: 201,
    description: 'The post',
    type: PostDto,
  })
  async create(@Body() body: PostCreateInput, @Req() req: RequestWithUser) {
    const { userId } = req.user;
    return this.postsService.create({
      ...body,
      user: {
        connect: {
          id: userId,
        },
      },
    });
  }

  @Post(':id/comments')
  @UseGuards(JwtOptionalAuthGuard)
  @ApiResponse({
    status: 201,
    description: 'The comment',
    type: CommentDto,
  })
  async createComment(
    @Param('id') id: string,
    @Body() body: CommentCreateBothInput,
    @Req() req: RequestWithMaybeUser,
  ) {
    const post = await this.postsService.getById(id);

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    if (req.user?.userId) {
      return this.commentsService.createUserComment(id, req.user.userId, body);
    }

    if (hasGuestInfo(body)) {
      return this.commentsService.createGuestComment(id, body);
    }

    throw new BadRequestException(
      'Guest name and email are required for unauthenticated comments',
    );
  }
}
