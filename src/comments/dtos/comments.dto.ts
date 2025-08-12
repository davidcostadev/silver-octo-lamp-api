import { ApiProperty } from '@nestjs/swagger';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { GuestDto } from 'src/guests/dtos/guests.dto';
import { UserDto } from 'src/users/services/dtos/users.dto';

export class CommentDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  content: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export class CommentsWithUserAndGuestDto extends CommentDto {
  @ApiProperty()
  user?: UserDto | null;

  @ApiProperty()
  guest?: GuestDto | null;
}

export class CommentsListDto {
  @ApiProperty({ type: [CommentsWithUserAndGuestDto] })
  data: CommentsWithUserAndGuestDto[];

  @ApiProperty({ type: PaginationDto })
  pagination: PaginationDto;
}
