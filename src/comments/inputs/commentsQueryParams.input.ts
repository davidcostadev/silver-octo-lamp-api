import { ApiProperty } from '@nestjs/swagger';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CommentsQueryParamsSchema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).optional(),
});

export class CommentsQueryParams extends createZodDto(
  CommentsQueryParamsSchema,
) {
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
}
