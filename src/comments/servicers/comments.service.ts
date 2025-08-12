import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  CommentCreateGuestInput,
  CommentCreateUserInput,
} from '../inputs/commentCreate.input';
import { GuestsService } from 'src/guests/servicers/guests.service';

@Injectable()
export class CommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly guestsService: GuestsService,
  ) {
    this.prisma = prisma;
  }

  findAll(blogPostId: string) {
    return this.prisma.comment.findMany({
      where: {
        blogPostId,
      },
    });
  }

  byPostId(blogPostId: string) {
    return this.prisma.comment.findMany({
      where: {
        blogPostId,
      },
    });
  }

  async createGuestComment(blogPostId: string, data: CommentCreateGuestInput) {
    const { guest } = data;
    let existingGuest = await this.guestsService.findGuestByEmail(guest.email);

    if (!existingGuest) {
      existingGuest = await this.guestsService.create({
        name: guest.name,
        email: guest.email,
      });
    }

    return this.prisma.comment.create({
      data: {
        content: data.content,
        blogPost: {
          connect: { id: blogPostId },
        },
        guest: { connect: { id: existingGuest.id } },
      },
    });
  }

  async createUserComment(
    blogPostId: string,
    userId: string,
    data: CommentCreateUserInput,
  ) {
    return this.prisma.comment.create({
      data: {
        content: data.content,
        blogPost: { connect: { id: blogPostId } },
        user: { connect: { id: userId } },
      },
    });
  }
}
