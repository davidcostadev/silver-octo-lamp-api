import { Module } from '@nestjs/common';
import { PostsController } from './posts.controler';
import { PostsService } from './posts.service';
import { PrismaService } from 'src/prisma.service';
import { CommentsService } from 'src/comments/comments.service';

@Module({
  controllers: [PostsController],
  providers: [PostsService, PrismaService, CommentsService],
})
export class PostsModule {}
