import { CopyIcon, PencilIcon, ShareIcon, TrashIcon } from '@hoon-ds/icons';
import { Button, DropdownMenu } from '@hoon-ds/react';

export default function BasicExample() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="secondary">옵션</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">
        <DropdownMenu.Item aria-keyshortcuts="Meta+E" onSelect={() => console.log('편집')}>
          <PencilIcon />
          편집
          <DropdownMenu.Shortcut>⌘E</DropdownMenu.Shortcut>
        </DropdownMenu.Item>
        <DropdownMenu.Item aria-keyshortcuts="Meta+D" onSelect={() => console.log('복제')}>
          <CopyIcon />
          복제
          <DropdownMenu.Shortcut>⌘D</DropdownMenu.Shortcut>
        </DropdownMenu.Item>
        <DropdownMenu.Item disabled>
          <ShareIcon />
          공유 (권한 없음)
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="critical" onSelect={() => console.log('삭제')}>
          <TrashIcon />
          삭제
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
