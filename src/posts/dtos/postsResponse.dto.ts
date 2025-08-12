import { ApiProperty } from '@nestjs/swagger';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { CommentsWithUserAndGuestDto } from 'src/comments/dtos/comments.dto';

export class PostDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  content: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export class PostWithCommentsDto extends PostDto {
  @ApiProperty({ type: [CommentsWithUserAndGuestDto] })
  comments: CommentsWithUserAndGuestDto[];
}

export class PostListDto {
  @ApiProperty({ type: [PostDto] })
  data: PostDto[];

  @ApiProperty({ type: PaginationDto })
  pagination: PaginationDto;
}
