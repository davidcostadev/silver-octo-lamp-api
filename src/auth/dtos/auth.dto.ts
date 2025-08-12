import { ApiProperty } from '@nestjs/swagger';
import { UserDto } from 'src/users/services/dtos/users.dto';

export class AuthUserResponse {
  @ApiProperty()
  token: string;

  @ApiProperty()
  user: UserDto;
}
