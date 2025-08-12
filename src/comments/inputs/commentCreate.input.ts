import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const CommentCreateUserSchema = z.object({
  content: z.string().min(1),
});

export const CommentCreateGuestSchema = z.object({
  content: z.string().min(1),
  guest: z.object({
    name: z.string().min(1),
    email: z.string().email(),
  }),
});

export const CommentCreateBothSchema = z.object({
  content: z.string().min(1),
  guest: z
    .object({
      name: z.string().min(1),
      email: z.string().email(),
    })
    .optional(),
});

export class CommentCreateBothInput extends createZodDto(
  CommentCreateBothSchema,
) {}

export class CommentCreateUserInput extends createZodDto(
  CommentCreateUserSchema,
) {}

export class CommentCreateGuestInput extends createZodDto(
  CommentCreateGuestSchema,
) {}
