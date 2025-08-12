import { Module } from '@nestjs/common';
import { PostsController } from './controllers/posts.controler';
import { PostsService } from './servicers/posts.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { CommentsService } from 'src/comments/servicers/comments.service';
import { JwtOptionalAuthGuard } from 'src/auth/jwt-optional.guard';
import { GuestsService } from 'src/guests/servicers/guests.service';

@Module({
  controllers: [PostsController],
  providers: [
    PostsService,
    PrismaService,
    CommentsService,
    GuestsService,
    JwtOptionalAuthGuard,
  ],
})
export class PostsModule {}
