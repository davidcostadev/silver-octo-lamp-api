import { Module } from '@nestjs/common';
import { PostsController } from './controllers/posts.controler';
import { PostsService } from './servicers/posts.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { CommentsService } from 'src/comments/servicers/comments.service';

@Module({
  controllers: [PostsController],
  providers: [PostsService, PrismaService, CommentsService],
})
export class PostsModule {}
