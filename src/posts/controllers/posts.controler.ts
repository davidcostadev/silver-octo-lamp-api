import { Controller, Get, Param } from '@nestjs/common';
import { PostsService } from '../servicers/posts.service';
import { CommentsService } from 'src/comments/servicers/comments.service';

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
}
