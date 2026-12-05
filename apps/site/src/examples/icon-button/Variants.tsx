import { GearIcon, TrashIcon } from '@hoon-ds/icons';
import { IconButton } from '@hoon-ds/react';

export default function VariantsExample() {
  return (
    <>
      <IconButton aria-label="설정" variant="primary">
        <GearIcon />
      </IconButton>
      <IconButton aria-label="설정" variant="secondary">
        <GearIcon />
      </IconButton>
      <IconButton aria-label="설정" variant="ghost">
        <GearIcon />
      </IconButton>
      <IconButton aria-label="삭제" variant="critical">
        <TrashIcon />
      </IconButton>
    </>
  );
}
