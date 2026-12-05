import { GearIcon } from '@hoon-ds/icons';
import { IconButton } from '@hoon-ds/react';

export default function StatesExample() {
  return (
    <>
      <IconButton aria-label="설정" variant="secondary" disabled>
        <GearIcon />
      </IconButton>
      <IconButton aria-label="설정" variant="secondary" loading>
        <GearIcon />
      </IconButton>
    </>
  );
}
