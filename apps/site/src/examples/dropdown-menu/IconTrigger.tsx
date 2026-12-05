import { DotsHorizontalIcon } from '@hoon-ds/icons';
import { DropdownMenu, IconButton } from '@hoon-ds/react';

export default function IconTriggerExample() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <IconButton aria-label="더보기">
          <DotsHorizontalIcon />
        </IconButton>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end">
        <DropdownMenu.Item>이름 바꾸기</DropdownMenu.Item>
        <DropdownMenu.Item>이동</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="critical">삭제</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
