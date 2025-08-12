import {
  Body,
Controller,
Get,
Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PostsService } from '../servicers/posts.service';
import { CommentsService } from 'src/comments/servicers/comments.service';
import { PostCreateInput } from '../inputs/postCreate.input';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RequestWithUser } from 'src/auth/models/auth.models';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly commentsService: CommentsService,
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

}
