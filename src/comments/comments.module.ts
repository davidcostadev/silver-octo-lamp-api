import { Module } from '@nestjs/common';
import { CommentsController } from './controllers/comments.controller';
import { CommentsService } from './servicers/comments.service';
import { GuestsService } from 'src/guests/servicers/guests.service';

@Module({
  controllers: [CommentsController],
  providers: [CommentsService, GuestsService],
})
export class CommentsModule {}
