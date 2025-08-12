import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';
import { ApiProperty } from '@nestjs/swagger';

export const AuthRegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export class AuthRegisterInput extends createZodDto(AuthRegisterSchema) {
  @ApiProperty({
    description: 'The name of the user',
    example: 'David Costa',
  })
  name: string;

  @ApiProperty({
    description: 'The email of the user',
    example: 'david.costa@prosigliere.com',
  })
  email: string;

  @ApiProperty({
    description: 'The password of the user',
    example: 'Password@123',
  })
  password: string;
}
