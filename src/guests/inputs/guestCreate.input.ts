import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';
import { ApiProperty } from '@nestjs/swagger';

export const GuestCreateSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export class GuestCreateInput extends createZodDto(GuestCreateSchema) {
  @ApiProperty({
    description: 'The name of the guest',
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    description: 'The email of the guest',
    example: 'john.doe@example.com',
  })
  email: string;
}
