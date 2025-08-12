import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';
import { ApiProperty } from '@nestjs/swagger';

export const AuthLoginSchema = z.object({
  email: z.string().email().describe('The email of the user'),
  password: z.string().min(6),
});

export class AuthLoginInput extends createZodDto(AuthLoginSchema) {
  @ApiProperty({
    description: 'The email of the user',
    example: 'david.costa@prosigliere.com',
  })
  email: string;

  @ApiProperty({
    example: 'Password@123',
  })
  password: string;
}
