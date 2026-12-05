import { CopyIcon } from '@hoon-ds/icons';
import { Button, DropdownMenu } from '@hoon-ds/react';

export default function InsetExample() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="secondary">편집</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">
        <DropdownMenu.Item>
          <CopyIcon />
          복사
        </DropdownMenu.Item>
        <DropdownMenu.Item inset>붙여넣기</DropdownMenu.Item>
        <DropdownMenu.Item inset>서식 없이 붙여넣기</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
