import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';
import { ApiProperty } from '@nestjs/swagger';

export const PostCreateSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

export class PostCreateInput extends createZodDto(PostCreateSchema) {
  @ApiProperty({
    description: 'The title of the post',
    example: 'My first post',
  })
  title: string;

  @ApiProperty({
    description: 'The content of the post',
    example: 'This is the content of my first post',
  })
  content: string;
}
