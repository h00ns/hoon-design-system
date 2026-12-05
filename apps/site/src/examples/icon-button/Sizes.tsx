import { CloseIcon } from '@hoon-ds/icons';
import { IconButton } from '@hoon-ds/react';

export default function SizesExample() {
  return (
    <>
      <IconButton aria-label="닫기" size="sm" variant="secondary">
        <CloseIcon />
      </IconButton>
      <IconButton aria-label="닫기" size="md" variant="secondary">
        <CloseIcon />
      </IconButton>
      <IconButton aria-label="닫기" size="lg" variant="secondary">
        <CloseIcon />
      </IconButton>
    </>
  );
}
