import { ApiProperty } from '@nestjs/swagger';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const PostsQueryParamsSchema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).optional(),
  orderBy: z
    .enum(['title.asc', 'title.desc', 'createdAt.asc', 'createdAt.desc'])
    .optional(),
});

export class PostsQueryParams extends createZodDto(PostsQueryParamsSchema) {
  @ApiProperty({
    description: 'The page number',
    default: 1,
    example: 1,
  })
  page: number;

  @ApiProperty({
    description: 'The number of items per page',
    default: 10,
    example: 10,
  })
  limit: number;

  @ApiProperty({
    description: 'The order by field',
    example: 'title.asc',
  })
  orderBy: 'title.asc' | 'title.desc' | 'createdAt.asc' | 'createdAt.desc';
}
