import { Controller, Get } from '@nestjs/common';
import { Query } from '@nestjs/common';
import { CommentsService } from '../servicers/comments.service';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  async findAll(@Query('blogPostId') blogPostId: string) {
    return this.commentsService.findAll(blogPostId);
  }
}
