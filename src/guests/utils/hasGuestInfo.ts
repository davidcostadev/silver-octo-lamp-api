import {
  CommentCreateBothInput,
  CommentCreateGuestInput,
} from 'src/comments/inputs/commentCreate.input';

export function hasGuestInfo(
  input: CommentCreateBothInput,
): input is CommentCreateGuestInput {
  return (
    typeof input.guest?.name === 'string' &&
    input.guest.name.trim() !== '' &&
    typeof input.guest?.email === 'string' &&
    input.guest.email.trim() !== ''
  );
}
