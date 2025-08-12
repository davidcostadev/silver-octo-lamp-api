import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
  BadRequestException,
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
import { GuestsService } from 'src/guests/servicers/guests.service';
import { omit } from 'lodash';
import { hasGuestInfo } from 'src/guests/utils/hasGuestInfo';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly commentsService: CommentsService,
    private readonly guestsService: GuestsService,
  ) {}

  @Get()
  async findAll() {
    return this.postsService.findAll();
  }

  @Get(':id/comments')
  async getCommentsByPostId(@Param('id') id: string) {
    return this.commentsService.byPostId(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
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
  async createComment(
    @Param('id') id: string,
    @Body() body: CommentCreateBothInput,
    @Req() req: RequestWithMaybeUser,
  ) {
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
